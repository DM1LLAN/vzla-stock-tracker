import Fastify from 'fastify';
import cors from '@fastify/cors';
import pg from 'pg';
import { scrapeBVC } from './scraper.js';
import cron from 'node-cron';

const { Pool } = pg;

const fastify = Fastify({
  logger: true
});

await fastify.register(cors, { 
  origin: '*'
});

// Configure PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

fastify.get('/', async (request, reply) => {
  return { hello: 'world', message: 'VZLA Stock Tracker API is running' };
});

fastify.get('/api/health', async (request, reply) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    return { status: 'ok', db_time: result.rows[0].now };
  } catch (err) {
    fastify.log.error(err);
    reply.status(500).send({ error: 'Database connection failed' });
  }
});

fastify.post('/api/scrape', async (request, reply) => {
  const result = await scrapeBVC();
  return result;
});

fastify.get('/api/assets', async (request, reply) => {
  try {
    const client = await pool.connect();
    // Fetch latest prices for each asset by getting the distinct max record_date
    const result = await client.query(`
      WITH RankedPrices AS (
        SELECT asset_id, price_bs, price_usd, exchange_rate, record_date,
               ROW_NUMBER() OVER(PARTITION BY asset_id ORDER BY record_date DESC) as rn
        FROM history_prices
      )
      SELECT a.id, a.ticker, a.company_name, a.sector,
             rp.price_bs, rp.price_usd, rp.exchange_rate, rp.record_date
      FROM assets a
      LEFT JOIN RankedPrices rp ON a.id = rp.asset_id AND rp.rn = 1
      ORDER BY a.id
    `);
    client.release();
    return result.rows;
  } catch (err) {
    fastify.log.error(err);
    reply.status(500).send({ error: 'Database query failed' });
  }
});

const start = async () => {
  try {
    // Listen on 0.0.0.0 for Docker container
    await fastify.listen({ port: process.env.PORT || 4000, host: '0.0.0.0' });
    
    // Schedule scraper to run daily at 5:00 PM
    cron.schedule('0 17 * * 1-5', () => {
      console.log('Running scheduled Web Scraping...');
      scrapeBVC();
    });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
