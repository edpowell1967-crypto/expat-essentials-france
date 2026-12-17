const pool = require('./db')
const test = require('node:test')
const assert = require('node:assert/strict')
const app = require('./server')

test('GET /api/health returns backend status', async () => {
  const server = app.listen(0)

  try {
    const address = server.address()
    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/health`
    )

    assert.equal(response.status, 200)

    const data = await response.json()

    assert.deepEqual(data, {
      message: 'Expat Essentials France backend is running.'
    })
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})
test('GET /api/products returns product data', async (t) => {
  const mockProducts = [
    {
      id: 1,
      americanProduct: 'Peanut butter',
      description: 'A familiar spread for toast and snacks.',
      category: 'Food',
      frenchAlternative: 'Beurre de cacahuètes',
      alternativeNotes: 'Made with 100% peanuts.'
    }
  ]

  t.mock.method(pool, 'query', async () => ({
    rows: mockProducts
  }))

  const server = app.listen(0)

  try {
    const address = server.address()

    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/products`
    )

    assert.equal(response.status, 200)

    const data = await response.json()

    assert.deepEqual(data, mockProducts)
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})
test('GET /api/categories returns category names', async (t) => {
  const mockCategories = [
    { id: 1, name: 'Food' },
    { id: 2, name: 'Household' },
    { id: 3, name: 'Personal Care' }
  ]

  t.mock.method(pool, 'query', async () => ({
    rows: mockCategories
  }))

  const server = app.listen(0)

  try {
    const address = server.address()

    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/categories`
    )

    assert.equal(response.status, 200)

    const data = await response.json()

    assert.deepEqual(data, [
      'Food',
      'Household',
      'Personal Care'
    ])
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})
test('GET /api/alternatives returns French alternatives', async (t) => {
  const mockAlternatives = [
    {
      id: 1,
      productId: 1,
      americanProduct: 'Peanut butter',
      frenchName: 'Beurre de cacahuètes',
      notes: 'Look for a version made with 100% peanuts.'
    }
  ]

  t.mock.method(pool, 'query', async () => ({
    rows: mockAlternatives
  }))

  const server = app.listen(0)

  try {
    const address = server.address()

    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/alternatives`
    )

    assert.equal(response.status, 200)

    const data = await response.json()

    assert.deepEqual(data, mockAlternatives)
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})
test('GET /api/products handles database errors', async (t) => {
  t.mock.method(pool, 'query', async () => {
    throw new Error('Simulated database failure')
  })

  const server = app.listen(0)

  try {
    const address = server.address()

    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/products`
    )

    assert.equal(response.status, 500)

    const data = await response.json()

    assert.deepEqual(data, {
      error: 'Failed to retrieve products.'
    })
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})