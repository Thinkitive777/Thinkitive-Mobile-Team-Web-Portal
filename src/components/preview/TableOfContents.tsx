import { useEffect, useMemo, useState } from 'react'
import type { Block } from '../../types'
import { slugify } from '../../utils/slug'
import styles from './TableOfContents.module.css'

interface HeadingItem {
  id: string
  text: string
  level: 1 | 2 | 3
}

/**
 * Builds a Table of Contents from the article's heading blocks and highlights
 * the section currently in view using an IntersectionObserver.
 */
export default function TableOfContents({ blocks }: { blocks: Block[] }) {
  const headings = useMemo<HeadingItem[]>(() => {
    return blocks
      .filter(
        (b) =>
          b.type === 'heading1' ||
          b.type === 'heading2' ||
          b.type === 'heading3',
      )
      .filter((b) => b.content.trim().length > 0)
      .map((b) => ({
        id: slugify(b.content),
        text: b.content,
        level: b.type === 'heading1' ? 1 : b.type === 'heading2' ? 2 : 3,
      }))
  }, [blocks])

  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    )
    headings.forEach((h) => {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  const onClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88
      window.scrollTo({ top, behavior: 'smooth' })
      setActiveId(id)
    }
  }

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <p className={styles.label}>On this page</p>
      <ul className={styles.list}>
        {headings.map((h) => (
          <li key={h.id} data-level={h.level}>
            <a
              href={`#${h.id}`}
              className={styles.link}
              data-active={activeId === h.id}
              onClick={(e) => onClick(e, h.id)}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
