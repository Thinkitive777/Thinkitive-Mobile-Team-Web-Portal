import { useMemo, useState } from 'react'
import type { Category } from '../types'
import { ARTICLES } from '../data/articles'
import SearchBar from '../components/articles/SearchBar'
import CategoryChips from '../components/articles/CategoryChips'
import ArticleCard from '../components/articles/ArticleCard'
import Button from '../components/ui/Button'
import styles from './TopicsPage.module.css'

/** Does an article belong to the (possibly broad) chip category? */
function matchesCategory(articleCategory: Category, chip: Category | 'All') {
  if (chip === 'All') return true
  if (chip === 'Others') {
    // "Others" collects anything not covered by a specific chip.
    const specific: Category[] = [
      'Swift',
      'UIKit',
      'SwiftUI',
      'React Native',
      'Kotlin',
      'Android',
      'Architecture',
      'Testing',
      'API Integration',
    ]
    return !specific.includes(articleCategory)
  }
  return articleCategory === chip
}

export default function TopicsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'All'>('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ARTICLES.filter((a) => {
      if (!matchesCategory(a.category, category)) return false
      if (!q) return true
      return (
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      )
    })
  }, [query, category])

  return (
    <div className="page-enter">
      <section className={styles.head}>
        <div className="container">
          <h1 className={styles.title}>Browse Topics</h1>
          <p className={styles.lead}>
            Explore documentation and implementation guides written by the Mobile
            Team. Search by keyword or filter by category.
          </p>

          <div className={styles.controls}>
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by title, author, or keyword…"
            />
          </div>
          <div className={styles.chips}>
            <CategoryChips active={category} onChange={setCategory} />
          </div>
        </div>
      </section>

      <section className={styles.results}>
        <div className="container">
          <div className={styles.resultsBar}>
            <span className={styles.count}>
              {results.length}{' '}
              {results.length === 1 ? 'article' : 'articles'}
              {category !== 'All' && (
                <>
                  {' '}
                  in <strong>{category}</strong>
                </>
              )}
            </span>
          </div>

          {results.length > 0 ? (
            <div className={styles.grid}>
              {results.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <div className={styles.emptyIcon} aria-hidden>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </div>
              <h3>No articles found</h3>
              <p>
                Nothing matches your search and filter. Try a different keyword
                or reset the filters.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
