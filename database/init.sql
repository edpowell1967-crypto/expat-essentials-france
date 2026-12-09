CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    american_name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT,
    category_id INTEGER NOT NULL REFERENCES categories(id)
);

CREATE TABLE french_alternatives (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    french_name VARCHAR(150) NOT NULL,
    notes TEXT,
    UNIQUE (product_id, french_name)
);

INSERT INTO categories (name)
VALUES
    ('Food'),
    ('Household'),
    ('Personal Care')
ON CONFLICT (name) DO NOTHING;

INSERT INTO products (american_name, description, category_id)
VALUES
    (
        'Peanut butter',
        'A familiar spread for toast and snacks.',
        (SELECT id FROM categories WHERE name = 'Food')
    ),
    (
        'Ranch dressing',
        'A creamy dressing often used for salads and dips.',
        (SELECT id FROM categories WHERE name = 'Food')
    ),
    (
        'Baking soda',
        'A pantry and household staple.',
        (SELECT id FROM categories WHERE name = 'Household')
    ),
    (
        'Paper towels',
        'Disposable towels for everyday cleaning.',
        (SELECT id FROM categories WHERE name = 'Household')
    ),
    (
        'Cotton swabs',
        'Small cotton-tipped personal care sticks.',
        (SELECT id FROM categories WHERE name = 'Personal Care')
    )
ON CONFLICT (american_name) DO NOTHING;

INSERT INTO french_alternatives (product_id, french_name, notes)
SELECT id, 'Beurre de cacahuètes', 'Look for a version made with 100% peanuts.'
FROM products
WHERE american_name = 'Peanut butter'
ON CONFLICT (product_id, french_name) DO NOTHING;

INSERT INTO french_alternatives (product_id, french_name, notes)
SELECT id, 'Sauce salade au yaourt', 'A creamy yogurt-based dressing is a useful local alternative.'
FROM products
WHERE american_name = 'Ranch dressing'
ON CONFLICT (product_id, french_name) DO NOTHING;

INSERT INTO french_alternatives (product_id, french_name, notes)
SELECT id, 'Bicarbonate de soude', 'Available in many supermarkets and pharmacies.'
FROM products
WHERE american_name = 'Baking soda'
ON CONFLICT (product_id, french_name) DO NOTHING;

INSERT INTO french_alternatives (product_id, french_name, notes)
SELECT id, 'Essuie-tout', 'The common French term for paper towels.'
FROM products
WHERE american_name = 'Paper towels'
ON CONFLICT (product_id, french_name) DO NOTHING;

INSERT INTO french_alternatives (product_id, french_name, notes)
SELECT id, 'Coton-tiges', 'You can find paper-stem versions in French pharmacies.'
FROM products
WHERE american_name = 'Cotton swabs'
ON CONFLICT (product_id, french_name) DO NOTHING;
