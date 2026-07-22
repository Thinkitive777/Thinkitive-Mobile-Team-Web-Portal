import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle'
import { useAboutLink } from '../../hooks/useAboutLink'
import styles from './Navbar.module.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Topics', to: '/topics' },
  { label: 'Write Article', to: '/write' },
  { label: 'About', to: '/#about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onAbout = useAboutLink()

  const isActive = (to: string) => {
    if (to === '/#about') return false
    if (to === '/') return pathname === '/'
    return pathname.startsWith(to)
  }

  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`}>
        <Link to="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.logo} aria-hidden>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="6" y="2" width="12" height="20" rx="3" fill="currentColor" opacity="0.9" />
              <rect x="9.5" y="18.5" width="5" height="1.6" rx="0.8" fill="#fff" />
            </svg>
          </span>
          <span className={styles.brandText}>
            Mobile Team <span className={styles.brandAccent}>Knowledge Portal</span>
          </span>
        </Link>

        <button
          className={styles.hamburger}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span data-open={open} />
          <span data-open={open} />
          <span data-open={open} />
        </button>

        <div className={`${styles.menu} ${open ? styles.menuOpen : ''}`}>
          <ul className={styles.links}>
            {links.map((link) =>
              link.to.includes('#') ? (
                <li key={link.to}>
                  <a
                    href={link.to}
                    className={styles.link}
                    onClick={(e) => {
                      onAbout(e)
                      setOpen(false)
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={styles.link}
                    data-active={isActive(link.to)}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
          <div className={styles.actions}>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  )
}
