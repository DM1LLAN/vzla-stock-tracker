CREATE TABLE IF NOT EXISTS assets (
    id SERIAL PRIMARY KEY,
    ticker VARCHAR(20) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    sector VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS history_prices (
    id SERIAL PRIMARY KEY,
    asset_id INTEGER REFERENCES assets(id),
    price_bs DECIMAL(15,2),
    price_usd DECIMAL(15,4),
    exchange_rate DECIMAL(15,2),
    record_date DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS user_transactions (
    id SERIAL PRIMARY KEY,
    type VARCHAR(10) CHECK (type IN ('BUY', 'SELL')),
    quantity INTEGER NOT NULL,
    price_bs DECIMAL(15,2),
    commission DECIMAL(15,2),
    transaction_date DATE NOT NULL
);

-- Insert initial assets to track
INSERT INTO assets (ticker, company_name, sector) VALUES
('MVZ.A', 'Mercantil Servicios Financieros', 'Finanzas'),
('BNC', 'Banco Nacional de Crédito', 'Finanzas'),
('RST', 'Ron Santa Teresa', 'Consumo'),
('CANTV.D', 'CANTV', 'Telecomunicaciones')
ON CONFLICT (ticker) DO NOTHING;
