import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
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
    {
      id: 3,
      americanProduct: 'Baking soda',
      description: 'A pantry and household staple.',
      category: 'Household',
    },
    {
      id: 4,
      americanProduct: 'Paper towels',
      description: 'Disposable towels for everyday cleaning.',
      category: 'Household',
    },
    {
      id: 5,
      americanProduct: 'Cotton swabs',
      description: 'Small cotton-tipped personal care sticks.',
      category: 'Personal Care',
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

function getProductNames() {
  return screen.getAllByRole('article').map((article) =>
    within(article).getByRole('heading', { level: 3 }).textContent,
  )
}

function silenceLoadErrors() {
  vi.spyOn(console, 'error').mockImplementation(() => {})
}

function fillSuggestionForm() {
  fireEvent.change(screen.getByLabelText(/American product name/), {
    target: { value: 'Ranch dressing' },
  })
  fireEvent.change(screen.getByLabelText(/Product category/), {
    target: { value: 'Food' },
  })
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

  it('filters Food and Household products and restores all products', async () => {
    mockSuccessfulApi()
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })

    fireEvent.click(screen.getByRole('button', { name: 'Food', exact: true }))
    expect(getProductNames()).toEqual(['Peanut butter', 'Ranch dressing'])

    fireEvent.click(screen.getByRole('button', { name: 'Household', exact: true }))
    expect(getProductNames()).toEqual(['Baking soda', 'Paper towels'])

    fireEvent.click(screen.getByRole('button', { name: 'All', exact: true }))
    expect(getProductNames()).toEqual([
      'Peanut butter',
      'Ranch dressing',
      'Baking soda',
      'Paper towels',
      'Cotton swabs',
    ])
  })

  it('searches products and resets the search results', async () => {
    mockSuccessfulApi()
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    const search = screen.getByRole('searchbox', {
      name: 'Search American products',
    })

    fireEvent.change(search, { target: { value: 'baking soda' } })
    expect(getProductNames()).toEqual(['Baking soda'])

    fireEvent.change(search, { target: { value: 'not a real product' } })
    expect(
      await screen.findByRole('heading', {
        name: 'No products match your search.',
      }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /show all essentials/i }))
    await screen.findByRole('heading', { name: 'Peanut butter' })

    expect(search).toHaveValue('')
    expect(getProductNames()).toHaveLength(5)
  })

  it.each([
    ['American product name', 'peanut butter', ['Peanut butter']],
    ['French alternative', 'beurre de cacahuètes', ['Peanut butter']],
    ['category', 'personal care', ['Cotton swabs']],
    ['product description', 'familiar spread for toast', ['Peanut butter']],
    ['alternative notes', '100% peanuts', ['Peanut butter']],
    ['case-insensitive text', 'PEANUT BUTTER', ['Peanut butter']],
    ['leading and trailing spaces', '  baking soda  ', ['Baking soda']],
  ])('searches by %s', async (_field, query, expectedProducts) => {
    mockSuccessfulApi()
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Search American products' }),
      { target: { value: query } },
    )

    expect(getProductNames()).toEqual(expectedProducts)
  })

  it('combines search results with the selected category filter', async () => {
    mockSuccessfulApi()
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fireEvent.click(screen.getByRole('button', { name: 'Household', exact: true }))
    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Search American products' }),
      { target: { value: 'pantry' } },
    )

    expect(getProductNames()).toEqual(['Baking soda'])
  })

  it('safely searches when product and alternative fields are null or missing', async () => {
    mockSuccessfulApi({
      '/api/products': [
        null,
        {
          id: 1,
          americanProduct: 'Peanut butter',
          category: null,
          description: null,
        },
        {
          id: 2,
          americanProduct: 'Baking soda',
          category: 'Household',
        },
      ],
      '/api/alternatives': [
        null,
        {
          id: 1,
          productId: 1,
          frenchName: null,
          notes: undefined,
        },
      ],
    })
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Search American products' }),
      { target: { value: 'peanut' } },
    )

    expect(getProductNames()).toEqual(['Peanut butter'])
  })

  it('does not duplicate product cards when a product has multiple alternatives', async () => {
    const peanutButter = apiData['/api/products'][0]
    mockSuccessfulApi({
      '/api/products': [
        peanutButter,
        {
          ...peanutButter,
          frenchAlternative: 'Purée de cacahuètes',
          alternativeNotes: 'Another local label to look for.',
        },
      ],
      '/api/alternatives': [
        ...apiData['/api/alternatives'],
        {
          id: 2,
          productId: 1,
          frenchName: 'Purée de cacahuètes',
          notes: 'Another local label to look for.',
        },
      ],
    })
    render(<App />)

    await screen.findByText('Beurre de cacahuètes')
    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Search American products' }),
      { target: { value: 'purée' } },
    )

    expect(getProductNames()).toEqual(['Peanut butter'])
    expect(screen.getByText('Beurre de cacahuètes')).toBeInTheDocument()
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
    silenceLoadErrors()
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

  it('shows an error when an API responds with HTTP 500', async () => {
    silenceLoadErrors()
    fetchMock.mockImplementation((url) =>
      Promise.resolve(jsonResponse(apiData[url], url !== '/api/products')),
    )
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the essentials right now.',
    )
  })

  it('shows an error when an API returns invalid product data', async () => {
    silenceLoadErrors()
    mockSuccessfulApi({
      '/api/products': { error: 'Unexpected response shape' },
    })
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the essentials right now.',
    )
  })

  it('shows an error when the categories endpoint fails', async () => {
    silenceLoadErrors()
    fetchMock.mockImplementation((url) => {
      if (url === '/api/categories') {
        return Promise.reject(new TypeError('Network unavailable'))
      }

      return Promise.resolve(jsonResponse(apiData[url]))
    })
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the essentials right now.',
    )
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('shows an error when the alternatives endpoint fails', async () => {
    silenceLoadErrors()
    fetchMock.mockImplementation((url) => {
      if (url === '/api/alternatives') {
        return Promise.reject(new TypeError('Network unavailable'))
      }

      return Promise.resolve(jsonResponse(apiData[url]))
    })
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the essentials right now.',
    )
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('retries all endpoints and clears the error after a successful retry', async () => {
    silenceLoadErrors()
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

  it('continues to show the error when a retry also fails', async () => {
    silenceLoadErrors()
    let productAttempts = 0
    let rejectRetry
    fetchMock.mockImplementation((url) => {
      if (url === '/api/products') {
        productAttempts += 1

        if (productAttempts === 2) {
          return new Promise((_resolve, reject) => {
            rejectRetry = reject
          })
        }

        return Promise.reject(new TypeError('Network unavailable'))
      }

      return Promise.resolve(jsonResponse(apiData[url]))
    })
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))

    await waitFor(() => expect(productAttempts).toBe(2))
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Loading products and French alternatives…',
    )

    await act(async () => {
      rejectRetry(new TypeError('Network unavailable'))
    })

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the essentials right now.',
    )
    expect(productAttempts).toBe(2)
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

  it('renders the product suggestion form', async () => {
    mockSuccessfulApi()
    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Suggest a product' }))
      .toBeInTheDocument()
    expect(screen.getByLabelText(/American product name/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Product category/)).toBeInTheDocument()
    expect(
      screen.getByLabelText('Suggested French alternative'),
    ).toBeInTheDocument()
    expect(
      screen.getByLabelText('Where the alternative can be found'),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Additional comments')).toBeInTheDocument()
    expect(screen.queryByLabelText('Your name')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Email address')).not.toBeInTheDocument()
  })

  it('shows required-field validation without sending a request', async () => {
    mockSuccessfulApi()
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fireEvent.submit(
      screen.getByRole('form', { name: 'Suggest an American product' }),
    )

    expect(screen.getByText('Enter an American product name.')).toBeInTheDocument()
    expect(screen.getByText('Choose a product category.')).toBeInTheDocument()
    expect(
      fetchMock.mock.calls.some(([url]) => url === '/api/suggestions'),
    ).toBe(false)
  })

  it('submits a suggestion and displays a success message', async () => {
    fetchMock.mockImplementation((url) =>
      Promise.resolve(
        jsonResponse(
          url === '/api/suggestions'
            ? { message: 'Suggestion received. Thank you!' }
            : apiData[url],
        ),
      ),
    )
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fillSuggestionForm()
    fireEvent.submit(
      screen.getByRole('form', { name: 'Suggest an American product' }),
    )

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Suggestion received. Thank you!',
    )
    const [, options] = fetchMock.mock.calls.find(
      ([url]) => url === '/api/suggestions',
    )
    expect(options.method).toBe('POST')
    expect(JSON.parse(options.body)).toMatchObject({
      productName: 'Ranch dressing',
      category: 'Food',
    })
  })

  it('displays the API error when suggestion submission fails', async () => {
    fetchMock.mockImplementation((url) =>
      Promise.resolve(
        jsonResponse(
          url === '/api/suggestions'
            ? { error: 'Unable to submit your suggestion right now.' }
            : apiData[url],
          url !== '/api/suggestions',
        ),
      ),
    )
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fillSuggestionForm()
    fireEvent.submit(
      screen.getByRole('form', { name: 'Suggest an American product' }),
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to submit your suggestion right now.',
    )
  })

  it('prevents repeated submissions while a request is pending', async () => {
    let resolveSubmission
    fetchMock.mockImplementation((url) => {
      if (url === '/api/suggestions') {
        return new Promise((resolve) => {
          resolveSubmission = resolve
        })
      }

      return Promise.resolve(jsonResponse(apiData[url]))
    })
    render(<App />)

    await screen.findByRole('heading', { name: 'Peanut butter' })
    fillSuggestionForm()
    const form = screen.getByRole('form', {
      name: 'Suggest an American product',
    })
    fireEvent.submit(form)
    fireEvent.submit(form)

    expect(
      fetchMock.mock.calls.filter(([url]) => url === '/api/suggestions'),
    ).toHaveLength(1)
    expect(
      screen.getByRole('button', { name: 'Sending…' }),
    ).toBeDisabled()

    await act(async () => {
      resolveSubmission(jsonResponse({ message: 'Suggestion received.' }))
    })
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Suggestion received.',
    )
  })
})
