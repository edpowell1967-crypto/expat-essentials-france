CREATE TABLE IF NOT EXISTS product_suggestions (
    id SERIAL PRIMARY KEY,
    product_name VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL REFERENCES categories(name),
    french_alternative VARCHAR(150),
    where_to_find VARCHAR(200),
    comments VARCHAR(1000),
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
