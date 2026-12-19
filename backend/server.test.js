const pool = require('./db')
const test = require('node:test')
const assert = require('node:assert/strict')
const app = require('./server')

const validSuggestion = {
  productName: 'Peanut butter',
  category: 'Food',
  frenchAlternative: 'Beurre de cacahuètes',
  whereToFind: 'Local supermarket',
  comments: 'A no-sugar option would be helpful.',
}

async function withServer(callback) {
  const server = app.listen(0)

  try {
    const address = server.address()
    await callback(`http://127.0.0.1:${address.port}`)
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
}

async function postSuggestion(baseUrl, body) {
  return fetch(`${baseUrl}/api/suggestions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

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

test('GET /api/ready reports when the database is connected', async (t) => {
  const query = t.mock.method(pool, 'query', async () => ({
    rows: [{ '?column?': 1 }],
  }))
  const server = app.listen(0)

  try {
    const address = server.address()
    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/ready`
    )

    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), {
      status: 'ready',
      database: 'connected',
    })
    assert.equal(query.mock.calls.length, 1)
    assert.equal(query.mock.calls[0].arguments[0], 'SELECT 1')
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error)
        else resolve()
      })
    })
  }
})

test('GET /api/ready reports database failures without exposing error details', async (t) => {
  const log = t.mock.method(console, 'error')
  t.mock.method(pool, 'query', async () => {
    throw new Error('Sensitive connection details')
  })
  const server = app.listen(0)

  try {
    const address = server.address()
    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/ready`
    )

    assert.equal(response.status, 503)
    assert.deepEqual(await response.json(), {
      status: 'not_ready',
      database: 'unavailable',
    })
    assert.deepEqual(log.mock.calls[0].arguments, [
      'Database readiness check failed.',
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

test('POST /api/suggestions stores a valid suggestion and returns 201', async (t) => {
  const query = t.mock.method(pool, 'query', async () => ({ rowCount: 1 }))

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, validSuggestion)

    assert.equal(response.status, 201)
    assert.deepEqual(await response.json(), {
      message: 'Suggestion received. Thank you!',
    })
  })

  const [sql, values] = query.mock.calls[0].arguments
  assert.match(sql, /INSERT INTO product_suggestions/)
  assert.deepEqual(values, [
    'Peanut butter',
    'Food',
    'Beurre de cacahuètes',
    'Local supermarket',
    'A no-sugar option would be helpful.',
  ])
})

test('POST /api/suggestions rejects a missing product name', async (t) => {
  const query = t.mock.method(pool, 'query')

  await withServer(async (baseUrl) => {
    const { productName, ...body } = validSuggestion
    const response = await postSuggestion(baseUrl, body)

    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), {
      error: 'American product name is required.',
    })
  })

  assert.equal(query.mock.calls.length, 0)
})

test('POST /api/suggestions rejects a missing category', async (t) => {
  const query = t.mock.method(pool, 'query')

  await withServer(async (baseUrl) => {
    const { category, ...body } = validSuggestion
    const response = await postSuggestion(baseUrl, body)

    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), {
      error: 'Product category is required.',
    })
  })

  assert.equal(query.mock.calls.length, 0)
})

test('POST /api/suggestions rejects categories that do not exist', async (t) => {
  const query = t.mock.method(pool, 'query', async () => ({ rowCount: 0 }))

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, {
      ...validSuggestion,
      category: 'Unknown category',
    })

    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), {
      error: 'Choose a valid product category.',
    })
  })

  assert.equal(query.mock.calls.length, 1)
})

test('POST /api/suggestions rejects invalid field types', async (t) => {
  const query = t.mock.method(pool, 'query')

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, {
      ...validSuggestion,
      productName: 42,
    })

    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), {
      error: 'American product name must be text.',
    })
  })

  assert.equal(query.mock.calls.length, 0)
})

test('POST /api/suggestions rejects personal data fields outside the form contract', async (t) => {
  const query = t.mock.method(pool, 'query')

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, {
      ...validSuggestion,
      email: 'person@example.test',
      name: 'A visitor',
    })

    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), {
      error: 'Request contains unsupported fields.',
    })
  })

  assert.equal(query.mock.calls.length, 0)
})

test('POST /api/suggestions rejects excessively long input', async (t) => {
  const query = t.mock.method(pool, 'query')

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, {
      ...validSuggestion,
      comments: 'x'.repeat(1001),
    })

    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), {
      error: 'Additional comments must be 1000 characters or fewer.',
    })
  })

  assert.equal(query.mock.calls.length, 0)
})

test('POST /api/suggestions returns a safe error when database insertion fails', async (t) => {
  const log = t.mock.method(console, 'error')
  t.mock.method(pool, 'query', async () => {
    throw new Error('Sensitive database connection details')
  })

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, validSuggestion)

    assert.equal(response.status, 500)
    assert.deepEqual(await response.json(), {
      error: 'Unable to submit your suggestion right now. Please try again later.',
    })
  })

  assert.deepEqual(log.mock.calls[0].arguments, [
    'Failed to save product suggestion.',
  ])
})

test('POST /api/suggestions treats SQL injection text as a parameter value', async (t) => {
  const query = t.mock.method(pool, 'query', async () => ({ rowCount: 1 }))
  const maliciousName = "'); DROP TABLE products; --"

  await withServer(async (baseUrl) => {
    const response = await postSuggestion(baseUrl, {
      ...validSuggestion,
      productName: maliciousName,
    })

    assert.equal(response.status, 201)
  })

  const [sql, values] = query.mock.calls[0].arguments
  assert.match(sql, /\$1/)
  assert.equal(sql.includes(maliciousName), false)
  assert.equal(values[0], maliciousName)
})

test('GET /api/suggestions is not publicly available', async (t) => {
  const query = t.mock.method(pool, 'query')

  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/suggestions`)
    assert.equal(response.status, 404)
  })

  assert.equal(query.mock.calls.length, 0)
})