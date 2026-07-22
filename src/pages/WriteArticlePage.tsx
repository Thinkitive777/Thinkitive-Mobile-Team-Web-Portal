import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDraft, createEmptyDraft, type Draft } from '../context/DraftContext'
import type { Block, Category } from '../types'
import { CATEGORIES } from '../data/categories'
import BlockEditor from '../components/editor/BlockEditor'
import Button from '../components/ui/Button'
import { formatDate } from '../utils/format'
import styles from './WriteArticlePage.module.css'

export default function WriteArticlePage() {
  const { draft, setDraft } = useDraft()
  const navigate = useNavigate()
  const [local, setLocal] = useState<Draft>(draft)

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setLocal((prev) => ({ ...prev, [key]: value }))

  const setBlocks = (blocks: Block[]) => update('blocks', blocks)

  const hasContent =
    local.title.trim().length > 0 ||
    local.blocks.some((b) => b.content.trim().length > 0)

  const goPreview = () => {
    setDraft(local)
    navigate('/preview')
  }

  const clearEditor = () => {
    if (
      hasContent &&
      !window.confirm('Clear the editor? This will remove all content.')
    ) {
      return
    }
    const fresh = createEmptyDraft()
    setLocal(fresh)
    setDraft(fresh)
  }

  return (
    <div className={`page-enter ${styles.page}`}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <span className={styles.eyebrow}>Write Article</span>
            <h1 className={styles.title}>New Article</h1>
          </div>
          <div className={styles.headerActions}>
            <Button variant="ghost" onClick={clearEditor}>
              Clear Editor
            </Button>
            <Button onClick={goPreview}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Preview
            </Button>
          </div>
        </div>

        {/* ---- Metadata ---- */}
        <section className={styles.metaCard}>
          <div className={styles.metaGrid}>
            <div className={styles.field}>
              <label htmlFor="author">Author Name</label>
              <input
                id="author"
                type="text"
                placeholder="e.g. Aarav Mehta"
                value={local.author}
                onChange={(e) => update('author', e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="title">Topic Name</label>
              <input
                id="title"
                type="text"
                placeholder="e.g. Understanding State in SwiftUI"
                value={local.title}
                onChange={(e) => update('title', e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className={styles.select}
                value={local.category}
                onChange={(e) =>
                  update('category', e.target.value as Category)
                }
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="text"
                value={formatDate(local.date)}
                readOnly
                className={styles.readonly}
                title="Automatically set to today's date"
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="description">Topic Description</label>
              <textarea
                id="description"
                rows={2}
                placeholder="A short summary that appears on topic cards and above the article."
                value={local.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* ---- Editor ---- */}
        <section className={styles.editorCard}>
          <div className={styles.editorHead}>
            <h2>Content</h2>
            <p>
              Add blocks and rearrange them with the arrows. Hover a block to
              change its type, insert, or delete.
            </p>
          </div>
          <BlockEditor blocks={local.blocks} onChange={setBlocks} />
        </section>

        <div className={styles.footerActions}>
          <Button variant="ghost" onClick={clearEditor}>
            Clear Editor
          </Button>
          <Button size="lg" onClick={goPreview}>
            Preview Article
          </Button>
        </div>
      </div>
    </div>
  )
}
