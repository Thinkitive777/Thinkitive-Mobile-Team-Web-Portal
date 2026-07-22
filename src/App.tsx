import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LandingPage from './pages/LandingPage'
import TopicsPage from './pages/TopicsPage'
import WriteArticlePage from './pages/WriteArticlePage'
import PreviewPage from './pages/PreviewPage'
import styles from './App.module.css'

/** Scrolls to top on route change (but leaves in-page hash anchors alone). */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className={styles.app}>
      <ScrollManager />
      <Navbar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/topics" element={<TopicsPage />} />
          <Route path="/write" element={<WriteArticlePage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
