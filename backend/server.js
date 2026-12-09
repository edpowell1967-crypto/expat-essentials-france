const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3001

app.use(cors())

const categories = ['Food', 'Household', 'Personal Care']

const products = [
  {
    id: 1,
    americanProduct: 'Peanut butter',
    frenchAlternative: 'Beurre de cacahuètes',
    category: 'Food',
  },
  {
    id: 2,
    americanProduct: 'Baking soda',
    frenchAlternative: 'Bicarbonate de soude',
    category: 'Household',
  },
  {
    id: 3,
    americanProduct: 'Cotton swabs',
    frenchAlternative: 'Coton-tiges',
    category: 'Personal Care',
  },
]

app.get('/api/health', (req, res) => {
  res.json({ message: 'Expat Essentials France backend is running.' })
})

app.get('/api/products', (req, res) => {
  res.json(products)
})

app.get('/api/categories', (req, res) => {
  res.json(categories)
})

app.listen(PORT, () => {
  console.log(`Expat Essentials France API is running on port ${PORT}.`)
})
