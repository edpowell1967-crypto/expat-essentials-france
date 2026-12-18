const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())

app.get('/api/health', (req, res) => {
  res.json({ message: 'Expat Essentials France backend is running.' })
})

app.get('/api/ready', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.status(200).json({
      status: 'ready',
      database: 'connected',
    })
  } catch {
    console.error('Database readiness check failed.')
    res.status(503).json({
      status: 'not_ready',
      database: 'unavailable',
    })
  }
})

app.get('/api/products', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        products.id,
        products.american_name AS "americanProduct",
        products.description,
        categories.name AS category,
        french_alternatives.french_name AS "frenchAlternative",
        french_alternatives.notes AS "alternativeNotes"
      FROM products
      JOIN categories ON categories.id = products.category_id
      LEFT JOIN french_alternatives
        ON french_alternatives.product_id = products.id
      ORDER BY products.id, french_alternatives.id
    `)

    res.json(result.rows)
  } catch (error) {
    console.error('Failed to retrieve products:', error.message)
    res.status(500).json({ error: 'Failed to retrieve products.' })
  }
})

app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name FROM categories ORDER BY id',
    )

    res.json(result.rows.map((category) => category.name))
  } catch (error) {
    console.error('Failed to retrieve categories:', error.message)
    res.status(500).json({ error: 'Failed to retrieve categories.' })
  }
})

app.get('/api/alternatives', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        french_alternatives.id,
        french_alternatives.product_id AS "productId",
        products.american_name AS "americanProduct",
        french_alternatives.french_name AS "frenchName",
        french_alternatives.notes
      FROM french_alternatives
      JOIN products ON products.id = french_alternatives.product_id
      ORDER BY french_alternatives.id
    `)

    res.json(result.rows)
  } catch (error) {
    console.error('Failed to retrieve alternatives:', error.message)
    res.status(500).json({ error: 'Failed to retrieve alternatives.' })
  }
})

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Expat Essentials France API is running on port ${PORT}.`)
  })
}

module.exports = app