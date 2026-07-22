import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDraft } from '../context/DraftContext'
import { getArticleById } from '../data/articles'
import ArticleRenderer, {
  type RenderableArticle,
} from '../components/preview/ArticleRenderer'
import TableOfContents from '../components/preview/TableOfContents'
import Button from '../components/ui/Button'
import styles from './PreviewPage.module.css'

interface LocationState {
  articleId?: string
}

export default function PreviewPage() {
  const { draft } = useDraft()
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as LocationState | null

  // A card sets articleId; otherwise we preview the live editor draft.
  const sampleArticle = state?.articleId
    ? getArticleById(state.articleId)
    : undefined
  const isSample = Boolean(sampleArticle)

  const article: RenderableArticle | null = useMemo(() => {
    if (sampleArticle) return sampleArticle
    const hasContent =
      draft.title.trim() ||
      draft.blocks.some((b) => b.content.trim().length > 0)
    if (!hasContent) return null
    return draft
  }, [sampleArticle, draft])

  if (!article) {
    return (
      <div className={`page-enter ${styles.emptyPage}`}>
        <div className="container">
          <div className={styles.empty}>
            <div className={styles.emptyIcon} aria-hidden>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
              </svg>
            </div>
            <h2>Nothing to preview yet</h2>
            <p>
              Your draft is empty. Head to the editor, add some content, and hit
              Preview to see it rendered here.
            </p>
            <Button to="/write" size="lg">
              Go to editor
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`page-enter ${styles.page}`}>
      <div className="container">
        <div className={styles.topBar}>
          <button className={styles.back} onClick={() => navigate(-1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Back
          </button>
          <span className={styles.previewTag}>
            {isSample ? 'Reading view' : 'Preview'}
          </span>
          {!isSample && (
            <Button to="/write" variant="secondary" size="sm">
              Edit article
            </Button>
          )}
        </div>

        <div className={styles.layout}>
          <div className={styles.main}>
            <ArticleRenderer article={article} />
          </div>
          <aside className={styles.sidebar}>
            <TableOfContents blocks={article.blocks} />
          </aside>
        </div>
      </div>
    </div>
  )
}
