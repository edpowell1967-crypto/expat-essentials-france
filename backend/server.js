const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json({ limit: '16kb' }))

const suggestionFieldLimits = {
  productName: 150,
  category: 100,
  frenchAlternative: 150,
  whereToFind: 200,
  comments: 1000,
}

function readSuggestionField(body, field, label, maxLength, required = false) {
  const value = body[field]

  if (value === undefined) {
    return required
      ? { error: `${label} is required.` }
      : { value: null }
  }

  if (typeof value !== 'string') {
    return { error: `${label} must be text.` }
  }

  const normalized = value.trim()

  if (required && !normalized) {
    return { error: `${label} is required.` }
  }

  if (normalized.length > maxLength) {
    return { error: `${label} must be ${maxLength} characters or fewer.` }
  }

  return { value: normalized || null }
}

function validateSuggestion(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' }
  }

  const allowedFields = new Set(Object.keys(suggestionFieldLimits))
  if (Object.keys(body).some((field) => !allowedFields.has(field))) {
    return { error: 'Request contains unsupported fields.' }
  }

  const productName = readSuggestionField(
    body,
    'productName',
    'American product name',
    suggestionFieldLimits.productName,
    true,
  )
  if (productName.error) return productName

  const category = readSuggestionField(
    body,
    'category',
    'Product category',
    suggestionFieldLimits.category,
    true,
  )
  if (category.error) return category

  const frenchAlternative = readSuggestionField(
    body,
    'frenchAlternative',
    'Suggested French alternative',
    suggestionFieldLimits.frenchAlternative,
  )
  if (frenchAlternative.error) return frenchAlternative

  const whereToFind = readSuggestionField(
    body,
    'whereToFind',
    'Where to find the alternative',
    suggestionFieldLimits.whereToFind,
  )
  if (whereToFind.error) return whereToFind

  const comments = readSuggestionField(
    body,
    'comments',
    'Additional comments',
    suggestionFieldLimits.comments,
  )
  if (comments.error) return comments

  return {
    values: [
      productName.value,
      category.value,
      frenchAlternative.value,
      whereToFind.value,
      comments.value,
    ],
  }
}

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

app.post('/api/suggestions', async (req, res) => {
  const validation = validateSuggestion(req.body)
  if (validation.error) {
    return res.status(400).json({ error: validation.error })
  }

  try {
    const result = await pool.query(
      `INSERT INTO product_suggestions
        (product_name, category, french_alternative, where_to_find, comments)
       SELECT $1, categories.name, $3, $4, $5
       FROM categories
       WHERE categories.name = $2
       RETURNING id`,
      validation.values,
    )

    if (result.rowCount === 0) {
      return res.status(400).json({
        error: 'Choose a valid product category.',
      })
    }

    return res.status(201).json({
      message: 'Suggestion received. Thank you!',
    })
  } catch {
    console.error('Failed to save product suggestion.')
    return res.status(500).json({
      error: 'Unable to submit your suggestion right now. Please try again later.',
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

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' })
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' })
  }

  return next(error)
})

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Expat Essentials France API is running on port ${PORT}.`)
  })
}

module.exports = app