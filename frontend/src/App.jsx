import { useEffect, useRef, useState } from 'react'
import './App.css'

const initialSuggestion = {
  productName: '',
  category: '',
  frenchAlternative: '',
  whereToFind: '',
  comments: '',
}

const suggestionFieldLimits = {
  productName: 150,
  category: 100,
  frenchAlternative: 150,
  whereToFind: 200,
  comments: 1000,
}

const categoryDetails = {
  Food: {
    icon: '🥖',
    description: 'Pantry favorites & treats',
    tag: 'Food favorite',
  },
  Household: {
    icon: '🧺',
    description: 'Everyday home essentials',
    tag: 'Home essential',
  },
  'Personal Care': {
    icon: '🫧',
    description: 'Your daily routine, sorted',
    tag: 'Personal care',
  },
}

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [alternatives, setAlternatives] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const [suggestion, setSuggestion] = useState(initialSuggestion)
  const [suggestionErrors, setSuggestionErrors] = useState({})
  const [suggestionFeedback, setSuggestionFeedback] = useState(null)
  const [isSubmittingSuggestion, setIsSubmittingSuggestion] = useState(false)
  const suggestionSubmissionInProgress = useRef(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProductData() {
      try {
        const responses = await Promise.all([
          fetch('/api/products', { signal: controller.signal }),
          fetch('/api/categories', { signal: controller.signal }),
          fetch('/api/alternatives', { signal: controller.signal }),
        ])

        if (responses.some((response) => !response.ok)) {
          throw new Error('A product API request failed.')
        }

        const [productData, categoryData, alternativeData] = await Promise.all(
          responses.map((response) => response.json()),
        )

        if (
          !Array.isArray(productData) ||
          !Array.isArray(categoryData) ||
          !Array.isArray(alternativeData)
        ) {
          throw new Error('The product API returned data in an unexpected format.')
        }

        setProducts(productData)
        setCategories(categoryData)
        setAlternatives(alternativeData)
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          console.error('Failed to load product data:', loadError)
          setError(
            'We couldn’t load the essentials right now. Please check that the backend is running and try again.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadProductData()

    return () => controller.abort()
  }, [retryCount])

  const normalizedSearch = search.trim().toLowerCase()
  const uniqueProducts = Array.from(
    new Map(
      products
        .filter(
          (product) =>
            product &&
            typeof product === 'object' &&
            product.id !== null &&
            product.id !== undefined,
        )
        .map((product) => [product.id, product]),
    ).values(),
  )
  const visibleProducts = uniqueProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory
    const productAlternatives = alternatives.filter(
      (alternative) => alternative?.productId === product.id,
    )
    const searchableText = [
      product.americanProduct,
      product.category,
      product.description,
      ...productAlternatives.flatMap((alternative) => [
        alternative.frenchName,
        alternative.notes,
      ]),
    ]
      .filter((value) => typeof value === 'string')
      .join(' ')
      .toLowerCase()
    const matchesSearch =
      !normalizedSearch || searchableText.includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  const suggestionCategories =
    categories.length > 0 ? categories : Object.keys(categoryDetails)

  function updateSuggestionField(field, value) {
    setSuggestion((currentSuggestion) => ({
      ...currentSuggestion,
      [field]: value,
    }))
    setSuggestionErrors((currentErrors) => ({
      ...currentErrors,
      [field]: '',
    }))
    setSuggestionFeedback(null)
  }

  async function submitSuggestion(event) {
    event.preventDefault()

    if (suggestionSubmissionInProgress.current) return

    const errors = {}
    if (!suggestion.productName.trim()) {
      errors.productName = 'Enter an American product name.'
    } else if (
      suggestion.productName.trim().length > suggestionFieldLimits.productName
    ) {
      errors.productName = `Use ${suggestionFieldLimits.productName} characters or fewer.`
    }

    if (!suggestion.category.trim()) {
      errors.category = 'Choose a product category.'
    } else if (suggestion.category.trim().length > suggestionFieldLimits.category) {
      errors.category = `Use ${suggestionFieldLimits.category} characters or fewer.`
    }

    const optionalFields = [
      ['frenchAlternative', 'Suggested French alternative'],
      ['whereToFind', 'Where to find the alternative'],
      ['comments', 'Additional comments'],
    ]
    optionalFields.forEach(([field, label]) => {
      if (suggestion[field].trim().length > suggestionFieldLimits[field]) {
        errors[field] = `${label} must be ${suggestionFieldLimits[field]} characters or fewer.`
      }
    })

    setSuggestionErrors(errors)
    setSuggestionFeedback(null)
    if (Object.keys(errors).length > 0) return

    suggestionSubmissionInProgress.current = true
    setIsSubmittingSuggestion(true)

    try {
      const response = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(suggestion),
      })
      const data = await response.json()

      if (!response.ok) {
        setSuggestionFeedback({
          type: 'error',
          message:
            typeof data.error === 'string'
              ? data.error
              : 'We couldn’t submit your suggestion. Please try again.',
        })
        return
      }

      setSuggestion(initialSuggestion)
      setSuggestionErrors({})
      setSuggestionFeedback({
        type: 'success',
        message: data.message || 'Thanks for sharing your suggestion!',
      })
    } catch {
      setSuggestionFeedback({
        type: 'error',
        message: 'We couldn’t submit your suggestion. Please try again.',
      })
    } finally {
      suggestionSubmissionInProgress.current = false
      setIsSubmittingSuggestion(false)
    }
  }

  function chooseCategory(category) {
    setSelectedCategory(category)
    document.getElementById('alternatives')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Expat Essentials France home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>expat essentials <strong>france</strong></span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#categories">Browse categories</a>
          <a href="#suggestions">Suggest a product</a>
          <a className="nav-cta" href="#alternatives">Find your French swap <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR LITTLE GUIDE TO FEELING AT HOME</span>
            <h1>A little taste of home.<br /><span>A lot of life in France.</span></h1>
            <p>
              New country, new aisles. Find familiar American favorites and
              discover the French alternatives locals love.
            </p>
            <form
              className="search-form"
              role="search"
              onSubmit={(event) => {
                event.preventDefault()
                document.getElementById('alternatives')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }}
            >
              <span className="search-icon" aria-hidden="true">⌕</span>
              <label className="visually-hidden" htmlFor="product-search">
                Search American products
              </label>
              <input
                id="product-search"
                type="search"
                placeholder="Try “peanut butter” or “baking soda”…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button type="submit">Search <span aria-hidden="true">→</span></button>
            </form>
            <div className="hero-note">
              <span className="note-avatars" aria-hidden="true"><i>☺</i><i>✳</i><i>♡</i></span>
              <span>Made for the little things you miss</span>
            </div>
          </div>
          <div className="hero-art" aria-label="A taste of home in France">
            <div className="art-sun" />
            <div className="art-label">BONJOUR<br /><strong>HOME</strong></div>
            <span className="art-item art-baguette" aria-hidden="true">🥖</span>
            <span className="art-item art-jar" aria-hidden="true">🥜</span>
            <span className="art-item art-flower" aria-hidden="true">🌼</span>
            <div className="art-caption"><span>FRANCE</span><span>♡</span><span>USA</span></div>
          </div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A GOOD PLACE TO START</span>
              <h2>What are you looking for?</h2>
            </div>
            <button className="text-button" type="button" onClick={() => chooseCategory('All')}>
              See all essentials <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => {
              const details = categoryDetails[category] || {
                icon: '🛍️',
                description: 'Everyday essentials',
              }

              return (
                <button
                  className={`category-card category-card-${index + 1}`}
                  key={category}
                  type="button"
                  onClick={() => chooseCategory(category)}
                >
                  <span className="category-icon" aria-hidden="true">{details.icon}</span>
                  <span className="category-info">
                    <strong>{category}</strong>
                    <small>{details.description}</small>
                  </span>
                  <span className="category-arrow" aria-hidden="true">↗</span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="alternatives-section" id="alternatives">
          <div className="section-heading alternatives-heading">
            <div>
              <span className="eyebrow">FAMILIAR FAVOURITES, FRENCH FINDS</span>
              <h2>Your French alternatives</h2>
              <p>Helpful little swaps to make settling in feel simpler.</p>
            </div>
            <span className="sample-note"><span aria-hidden="true">✦</span> A growing guide for everyday life</span>
          </div>
          <div className="filter-row" aria-label="Filter products by category">
            {['All', ...categories].map((category) => (
              <button
                className={`filter-chip${selectedCategory === category ? ' is-active' : ''}`}
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {isLoading ? (
            <div className="empty-state" role="status">
              <p>Loading products and French alternatives…</p>
            </div>
          ) : error ? (
            <div className="empty-state" role="alert">
              <h3>We hit a little snag</h3>
              <p>{error}</p>
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setIsLoading(true)
                  setError('')
                  setRetryCount((count) => count + 1)
                }}
              >
                Try again <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => {
                const details = categoryDetails[product.category] || {}
                const productAlternatives = alternatives.filter(
                  (alternative) => alternative?.productId === product.id,
                )

                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-card-top">
                      <span className="product-icon" aria-hidden="true">
                        {details.icon || '🛍️'}
                      </span>
                      <span className="product-tag">
                        {details.tag || 'Everyday essential'}
                      </span>
                    </div>
                    <span className="product-category">{product.category}</span>
                    <h3>{product.americanProduct}</h3>
                    <p className="product-note">{product.description}</p>
                    {productAlternatives.length > 0 ? (
                      productAlternatives.map((alternative) => (
                        <div key={alternative.id}>
                          <div className="swap-line"><span /> YOUR FRENCH FIND <span /></div>
                          <p className="french-name">{alternative.frenchName}</p>
                          <p className="product-note">{alternative.notes}</p>
                        </div>
                      ))
                    ) : (
                      <p className="product-note">
                        No French alternative has been added yet.
                      </p>
                    )}
                    <div className="product-card-footer">
                      <span className="flag-dot" aria-hidden="true">🇫🇷</span>
                      <span>Say it like a local</span>
                      <span className="footer-arrow" aria-hidden="true">↗</span>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <span aria-hidden="true">🔎</span>
              <h3>
                {normalizedSearch
                  ? 'No products match your search.'
                  : 'No products in this category yet.'}
              </h3>
              <p>Try another product name, or clear the category filter to browse everything.</p>
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setSearch('')
                  setSelectedCategory('All')
                }}
              >
                Show all essentials <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </section>

        <section className="little-note">
          <span className="note-sparkle" aria-hidden="true">✳</span>
          <p><strong>Settling in takes time.</strong> Consider this your friendly cheat sheet for the everyday stuff.</p>
          <span className="note-heart" aria-hidden="true">♥</span>
        </section>

        <section className="suggestions-section" id="suggestions">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HELP GROW THE GUIDE</span>
              <h2>Suggest a product</h2>
              <p>Tell us which American favorite you would like to find in France.</p>
            </div>
          </div>
          <form
            className="suggestion-form"
            aria-label="Suggest an American product"
            noValidate
            onSubmit={submitSuggestion}
          >
            <div className="suggestion-form-grid">
              <label className="suggestion-field" htmlFor="suggestion-product">
                <span className="suggestion-field-label">
                  American product name <span aria-hidden="true">*</span>
                </span>
                <input
                  id="suggestion-product"
                  name="productName"
                  type="text"
                  required
                  maxLength={suggestionFieldLimits.productName}
                  value={suggestion.productName}
                  aria-invalid={Boolean(suggestionErrors.productName)}
                  aria-describedby={
                    suggestionErrors.productName
                      ? 'suggestion-product-error'
                      : undefined
                  }
                  onChange={(event) =>
                    updateSuggestionField('productName', event.target.value)
                  }
                />
                {suggestionErrors.productName && (
                  <small id="suggestion-product-error" className="suggestion-field-error">
                    {suggestionErrors.productName}
                  </small>
                )}
              </label>

              <label className="suggestion-field" htmlFor="suggestion-category">
                <span className="suggestion-field-label">
                  Product category <span aria-hidden="true">*</span>
                </span>
                <select
                  id="suggestion-category"
                  name="category"
                  required
                  value={suggestion.category}
                  aria-invalid={Boolean(suggestionErrors.category)}
                  aria-describedby={
                    suggestionErrors.category
                      ? 'suggestion-category-error'
                      : undefined
                  }
                  onChange={(event) =>
                    updateSuggestionField('category', event.target.value)
                  }
                >
                  <option value="">Choose a category</option>
                  {suggestionCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {suggestionErrors.category && (
                  <small id="suggestion-category-error" className="suggestion-field-error">
                    {suggestionErrors.category}
                  </small>
                )}
              </label>

              <label className="suggestion-field" htmlFor="suggestion-alternative">
                Suggested French alternative
                <input
                  id="suggestion-alternative"
                  name="frenchAlternative"
                  type="text"
                  maxLength={suggestionFieldLimits.frenchAlternative}
                  value={suggestion.frenchAlternative}
                  aria-invalid={Boolean(suggestionErrors.frenchAlternative)}
                  aria-describedby={
                    suggestionErrors.frenchAlternative
                      ? 'suggestion-alternative-error'
                      : undefined
                  }
                  onChange={(event) =>
                    updateSuggestionField(
                      'frenchAlternative',
                      event.target.value,
                    )
                  }
                />
                {suggestionErrors.frenchAlternative && (
                  <small id="suggestion-alternative-error" className="suggestion-field-error">
                    {suggestionErrors.frenchAlternative}
                  </small>
                )}
              </label>

              <label className="suggestion-field" htmlFor="suggestion-location">
                Where the alternative can be found
                <input
                  id="suggestion-location"
                  name="whereToFind"
                  type="text"
                  maxLength={suggestionFieldLimits.whereToFind}
                  value={suggestion.whereToFind}
                  aria-invalid={Boolean(suggestionErrors.whereToFind)}
                  aria-describedby={
                    suggestionErrors.whereToFind
                      ? 'suggestion-location-error'
                      : undefined
                  }
                  onChange={(event) =>
                    updateSuggestionField('whereToFind', event.target.value)
                  }
                />
                {suggestionErrors.whereToFind && (
                  <small id="suggestion-location-error" className="suggestion-field-error">
                    {suggestionErrors.whereToFind}
                  </small>
                )}
              </label>

              <label className="suggestion-field suggestion-field-full" htmlFor="suggestion-comments">
                Additional comments
                <textarea
                  id="suggestion-comments"
                  name="comments"
                  maxLength={suggestionFieldLimits.comments}
                  rows="4"
                  value={suggestion.comments}
                  aria-invalid={Boolean(suggestionErrors.comments)}
                  aria-describedby={
                    suggestionErrors.comments ? 'suggestion-comments-error' : undefined
                  }
                  onChange={(event) =>
                    updateSuggestionField('comments', event.target.value)
                  }
                />
                {suggestionErrors.comments && (
                  <small id="suggestion-comments-error" className="suggestion-field-error">
                    {suggestionErrors.comments}
                  </small>
                )}
              </label>
            </div>

            <div className="suggestion-form-footer">
              <p>
                No name or email is needed. Please don’t include personal
                contact details in your comments.
              </p>
              <button
                className="suggestion-submit"
                type="submit"
                disabled={isSubmittingSuggestion}
              >
                {isSubmittingSuggestion ? 'Sending…' : 'Send suggestion'}
                {!isSubmittingSuggestion && <span aria-hidden="true">→</span>}
              </button>
            </div>
            {suggestionFeedback && (
              <p className={`suggestion-feedback is-${suggestionFeedback.type}`} role={suggestionFeedback.type === 'error' ? 'alert' : 'status'}>
                {suggestionFeedback.message}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" aria-label="Expat Essentials France home">
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span>expat essentials <strong>france</strong></span>
        </a>
        <p>For the little things that make a new place feel like home.</p>
        <span className="copyright">Made with <span aria-label="love">♥</span> for life in France · 2025</span>
      </footer>
    </div>
  )
}

export default App
