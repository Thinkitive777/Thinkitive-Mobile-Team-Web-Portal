import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from '../components/ui/Button'
import ArticleCard from '../components/articles/ArticleCard'
import { ARTICLES } from '../data/articles'
import { CATEGORIES } from '../data/categories'
import styles from './LandingPage.module.css'

const featured = ARTICLES.slice(0, 3)

const aboutPoints = [
  {
    title: 'Capture what we learn',
    body: 'Every hard-won fix, architecture decision, and integration gotcha lives in one searchable place instead of scattered across chats and memories.',
  },
  {
    title: 'Encourage knowledge sharing',
    body: 'Writing is easy and enjoyable, so the team is motivated to document implementation approaches and pass expertise forward.',
  },
  {
    title: 'Make information easy to read',
    body: 'A clean, consistent reading experience with proper typography and code formatting keeps our docs pleasant to maintain and revisit.',
  },
]

export default function LandingPage() {
  const location = useLocation()

  // When navigated here with a scroll target (e.g. the nav "About" link from
  // another route), smooth-scroll to that section once the page has mounted.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!target) return
    const el = document.getElementById(target)
    if (!el) return
    const id = window.requestAnimationFrame(() => {
      const top = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top, behavior: 'smooth' })
    })
    return () => window.cancelAnimationFrame(id)
  }, [location.state])

  return (
    <div className="page-enter">
      {/* ---- Hero ---- */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} />
              Mobile Engineering · Internal Docs
            </span>
            <h1 className={styles.title}>Mobile Team Knowledge Portal</h1>
            <p className={styles.subtitle}>
              A centralized platform where the Mobile Team can create and
              organize technical documentation, implementation guides, best
              practices, and learning resources.
            </p>
            <div className={styles.actions}>
              <Button to="/topics" size="lg">
                Browse Topics
              </Button>
              <Button to="/write" size="lg" variant="secondary">
                Write Article
              </Button>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <strong>{ARTICLES.length}+</strong>
                <span>Sample articles</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <strong>{CATEGORIES.length}</strong>
                <span>Topic categories</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <strong>iOS · Android · RN</strong>
                <span>Covered platforms</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.heroGlow} aria-hidden />
      </section>

      {/* ---- Topic marquee ---- */}
      <section className={styles.tags}>
        <div className="container">
          <div className={styles.tagRow}>
            {CATEGORIES.map((c) => (
              <span key={c} className={styles.tag}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---- About ---- */}
      <section id="about" className={styles.about}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>Why this portal exists</span>
            <h2 className={styles.sectionTitle}>
              Built so every developer can learn from previous work
            </h2>
            <p className={styles.sectionLead}>
              As the Mobile Team grows, so does the knowledge we build every day.
              This portal turns that knowledge into durable, readable
              documentation — so no lesson has to be learned twice.
            </p>
          </div>

          <div className={styles.aboutGrid}>
            {aboutPoints.map((point, i) => (
              <div key={point.title} className={styles.aboutCard}>
                <span className={styles.aboutNum}>0{i + 1}</span>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Featured topics ---- */}
      <section className={styles.featured}>
        <div className="container">
          <div className={styles.featuredHead}>
            <div>
              <span className={styles.eyebrow}>Featured topics</span>
              <h2 className={styles.sectionTitle}>Fresh from the team</h2>
            </div>
            <Link to="/topics" className={styles.viewAll}>
              View all topics
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          <div className={styles.cards}>
            {featured.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2>Have something worth documenting?</h2>
            <p>
              Turn your latest implementation into a guide the whole team can
              learn from. The editor makes it effortless.
            </p>
            <Button to="/write" size="lg">
              Start writing
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
