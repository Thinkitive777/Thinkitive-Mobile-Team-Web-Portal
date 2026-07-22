import { useNavigate } from 'react-router-dom'
import type { Article } from '../../types'
import CategoryBadge from '../ui/CategoryBadge'
import Avatar from '../ui/Avatar'
import { formatDate } from '../../utils/format'
import styles from './ArticleCard.module.css'

interface Props {
  article: Article
  /** When true the card shows the category badge in the header row. */
  showCategory?: boolean
}

/**
 * A card summarizing an article. "Read More" loads the article into the draft
 * context and opens the Preview page so it renders exactly as a reader sees it.
 */
export default function ArticleCard({ article, showCategory = true }: Props) {
  const navigate = useNavigate()

  const open = () => {
    navigate('/preview', { state: { articleId: article.id } })
  }

  return (
    <article className={styles.card} onClick={open}>
      <div className={styles.top}>
        {showCategory && <CategoryBadge category={article.category} size="sm" />}
        <span className={styles.readTime}>{article.readTime} min read</span>
      </div>

      <h3 className={styles.title}>{article.title}</h3>
      <p className={styles.desc}>{article.description}</p>

      <div className={styles.footer}>
        <div className={styles.author}>
          <Avatar name={article.author} size={30} />
          <div className={styles.authorMeta}>
            <span className={styles.authorName}>{article.author}</span>
            <span className={styles.date}>{formatDate(article.date)}</span>
          </div>
        </div>
        <button
          className={styles.readMore}
          onClick={(e) => {
            e.stopPropagation()
            open()
          }}
        >
          Read More
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </article>
  )
}
