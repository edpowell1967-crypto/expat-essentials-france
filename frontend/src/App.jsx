import { useState } from 'react'
import './App.css'

const categories = [
  { name: 'Food', icon: '🥖', description: 'Pantry favorites & treats' },
  { name: 'Household', icon: '🧺', description: 'Everyday home essentials' },
  { name: 'Personal Care', icon: '🫧', description: 'Your daily routine, sorted' },
]

const products = [
  {
    category: 'Food',
    american: 'Peanut butter',
    french: 'Beurre de cacahuètes',
    note: 'Look for “100% cacahuètes” for a simple, less-sweet option.',
    icon: '🥜',
    tag: 'Pantry staple',
  },
  {
    category: 'Food',
    american: 'Ranch dressing',
    french: 'Sauce salade au yaourt',
    note: 'A creamy, tangy yogurt dressing makes a lovely everyday swap.',
    icon: '🥗',
    tag: 'Easy swap',
  },
  {
    category: 'Household',
    american: 'Baking soda',
    french: 'Bicarbonate de soude',
    note: 'Find it in the household aisle or at a local pharmacy.',
    icon: '🧼',
    tag: 'Multi-purpose',
  },
  {
    category: 'Household',
    american: 'Paper towels',
    french: 'Essuie-tout',
    note: 'Usually sold in rolls at supermarkets and convenience shops.',
    icon: '🧻',
    tag: 'Household',
  },
  {
    category: 'Personal Care',
    american: 'Cotton swabs',
    french: 'Coton-tiges',
    note: 'You’ll often find paper-stem versions in French pharmacies.',
    icon: '🌿',
    tag: 'Pharmacy find',
  },
  {
    category: 'Personal Care',
    american: 'Moisturizer',
    french: 'Crème hydratante',
    note: 'Browse the skincare aisle or ask for a crème pour le visage.',
    icon: '🧴',
    tag: 'Daily care',
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const normalizedSearch = search.trim().toLowerCase()
  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch =
      !normalizedSearch ||
      `${product.american} ${product.french} ${product.category} ${product.note}`
        .toLowerCase()
        .includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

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
                Search American products or French alternatives
              </label>
              <input
                id="product-search"
                type="search"
                placeholder="Try “peanut butter” or “bicarbonate”…"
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
            {categories.map((category, index) => (
              <button
                className={`category-card category-card-${index + 1}`}
                key={category.name}
                type="button"
                onClick={() => chooseCategory(category.name)}
              >
                <span className="category-icon" aria-hidden="true">{category.icon}</span>
                <span className="category-info">
                  <strong>{category.name}</strong>
                  <small>{category.description}</small>
                </span>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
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
            {['All', ...categories.map((category) => category.name)].map((category) => (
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
          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.american}>
                  <div className="product-card-top">
                    <span className="product-icon" aria-hidden="true">{product.icon}</span>
                    <span className="product-tag">{product.tag}</span>
                  </div>
                  <span className="product-category">{product.category}</span>
                  <h3>{product.american}</h3>
                  <div className="swap-line"><span /> YOUR FRENCH FIND <span /></div>
                  <p className="french-name">{product.french}</p>
                  <p className="product-note">{product.note}</p>
                  <div className="product-card-footer">
                    <span className="flag-dot" aria-hidden="true">🇫🇷</span>
                    <span>Say it like a local</span>
                    <span className="footer-arrow" aria-hidden="true">↗</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <span aria-hidden="true">🔎</span>
              <h3>No matches just yet</h3>
              <p>Try another search, or clear the category filter to browse everything.</p>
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
