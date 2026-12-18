import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

const apiData = {
  '/api/products': [
    {
      id: 1,
      americanProduct: 'Peanut butter',
      description: 'A familiar spread for toast and snacks.',
      category: 'Food',
    },
    {
      id: 2,
      americanProduct: 'Ranch dressing',
      description: 'A creamy dressing for salads and dips.',
      category: 'Food',
    },
  ],
  '/api/categories': ['Food', 'Household', 'Personal Care'],
  '/api/alternatives': [
    {
      id: 1,
      productId: 1,
      frenchName: 'Beurre de cacahuètes',
      notes: 'Look for a version made with 100% peanuts.',
    },
  ],
}

let fetchMock

function jsonResponse(data, ok = true) {
  return {
    ok,
    json: vi.fn().mockResolvedValue(data),
  }
}

function mockSuccessfulApi(overrides = {}) {
  const responses = { ...apiData, ...overrides }
  fetchMock.mockImplementation((url) => Promise.resolve(jsonResponse(responses[url])))
}

describe('App', () => {
  beforeEach(() => {
    fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
  })

  it('loads products and categories from all API endpoints', async () => {
    mockSuccessfulApi()
    render(<App />)

    expect(
      screen.getByText('Loading products and French alternatives…'),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { name: 'Peanut butter' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', {
        name: /Food\s*Pantry favorites & treats/,
      }),
    ).toBeInTheDocument()
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      '/api/products',
      '/api/categories',
      '/api/alternatives',
    ])
  })

  it('displays French alternatives associated with their products', async () => {
    mockSuccessfulApi({
      '/api/alternatives': [
        {
          id: 1,
          productId: 1,
          frenchName: 'Beurre de cacahuètes',
          notes: 'Look for a version made with 100% peanuts.',
        },
        {
          id: 2,
          productId: 1,
          frenchName: 'Purée de cacahuètes',
          notes: 'Another local label to look for.',
        },
      ],
    })
    render(<App />)

    expect(await screen.findByText('Beurre de cacahuètes')).toBeInTheDocument()
    expect(screen.getByText('Purée de cacahuètes')).toBeInTheDocument()
  })

  it('shows the empty state when the product endpoint returns no products', async () => {
    mockSuccessfulApi({
      '/api/products': [],
      '/api/categories': [],
      '/api/alternatives': [],
    })
    render(<App />)

    expect(
      await screen.findByRole('heading', {
        name: 'No products in this category yet.',
      }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('shows an error when an API request fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockImplementation((url) => {
      if (url === '/api/products') {
        return Promise.reject(new TypeError('Network unavailable'))
      }

      return Promise.resolve(jsonResponse(apiData[url]))
    })
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the essentials right now.',
    )
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
  })

  it('retries all endpoints and clears the error after a successful retry', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const attempts = new Map()
    fetchMock.mockImplementation((url) => {
      const attempt = (attempts.get(url) || 0) + 1
      attempts.set(url, attempt)

      if (url === '/api/products' && attempt === 1) {
        return Promise.reject(new TypeError('Network unavailable'))
      }

      return Promise.resolve(jsonResponse(apiData[url]))
    })
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))

    expect(
      await screen.findByRole('heading', { name: 'Peanut butter' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(attempts.get('/api/products')).toBe(2)
    expect(attempts.get('/api/categories')).toBe(2)
    expect(attempts.get('/api/alternatives')).toBe(2)
  })

  it('aborts in-flight API requests when unmounted', async () => {
    fetchMock.mockImplementation((_url, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener(
        'abort',
        () => {
          const error = new Error('Request aborted')
          error.name = 'AbortError'
          reject(error)
        },
        { once: true },
      )
    }))
    const { unmount } = render(<App />)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3))
    const signals = fetchMock.mock.calls.map(([, options]) => options.signal)

    unmount()

    expect(signals).toHaveLength(3)
    expect(signals.every((signal) => signal.aborted)).toBe(true)
  })
})
