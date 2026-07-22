import { Link } from 'react-router-dom'
import { useAboutLink } from '../../hooks/useAboutLink'
import styles from './Footer.module.css'

export default function Footer() {
  const onAbout = useAboutLink()
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <div className={styles.brand}>Mobile Team Knowledge Portal</div>
          <p className={styles.tagline}>
            Documentation, implementation guides, and best practices — written by
            the team, for the team.
          </p>
        </div>
        <nav className={styles.nav} aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/topics">Topics</Link>
          <Link to="/write">Write Article</Link>
          <a href="/#about" onClick={onAbout}>
            About
          </a>
        </nav>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          Built for the Mobile Engineering Team · Frontend-only demo · No data
          leaves your browser.
        </div>
      </div>
    </footer>
  )
}
