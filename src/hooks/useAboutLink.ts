import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/** Smoothly scroll an element (offset for the sticky nav) into view. */
function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 72
  window.scrollTo({ top, behavior: 'smooth' })
}

/**
 * Returns an onClick handler for "About" links that scrolls to the About
 * section on the landing page — navigating home first (via the SPA router,
 * no full reload) when the user is on another route.
 */
export function useAboutLink() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      if (pathname === '/') {
        scrollToId('about')
      } else {
        navigate('/', { state: { scrollTo: 'about' } })
      }
    },
    [navigate, pathname],
  )
}
