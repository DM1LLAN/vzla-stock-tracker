import * as cheerio from 'cheerio';
import pg from 'pg';

const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function scrapeExchangeRates() {
  // In a real scenario, this would scrape BCV and EnParalelo.
  // For the hackathon MVP, we simulate fetching from an API.
  try {
    const defaultRate = 36.50; // Mock current approx BCV rate
    console.log(`[Scraper] Fetched exchange rate: $1 = ${defaultRate} Bs.`);
    return defaultRate;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    return null;
  }
}

export async function scrapeBVC() {
  console.log('[Scraper] Starting BVC scraping...');
  const exchangeRate = await scrapeExchangeRates();
  if (!exchangeRate) return;

  try {
    // Mocking BVC prices. For the hackathon MVP, fetching live can be flaky. 
    // This demonstrates the core utility.
    const mockedPrices = [
      { ticker: 'MVZ.A', priceBs: 15.50 },
      { ticker: 'BNC', priceBs: 2.10 },
      { ticker: 'RST', priceBs: 4.80 },
      { ticker: 'CANTV.D', priceBs: 8.90 }
    ];

    const client = await pool.connect();

    for (const item of mockedPrices) {
      const assetRes = await client.query('SELECT id FROM assets WHERE ticker = $1', [item.ticker]);
      if (assetRes.rows.length === 0) continue;
      
      const assetId = assetRes.rows[0].id;
      const priceUsd = item.priceBs / exchangeRate;

      await client.query(`
        INSERT INTO history_prices (asset_id, price_bs, price_usd, exchange_rate, record_date)
        VALUES ($1, $2, $3, $4, CURRENT_DATE)
      `, [assetId, item.priceBs, priceUsd, exchangeRate]);
    }
    client.release();
    console.log('[Scraper] Mocked BVC data saved to database.');
    return { success: true, count: mockedPrices.length, exchangeRate };
  } catch (error) {
    console.error('Error scraping BVC:', error);
    return { success: false, error: error.message };
  }
}
