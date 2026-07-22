import type { Block, Category } from '../../types'
import CategoryBadge from '../ui/CategoryBadge'
import Avatar from '../ui/Avatar'
import BlockRenderer from './BlockRenderer'
import { formatDate } from '../../utils/format'
import styles from './ArticleRenderer.module.css'

export interface RenderableArticle {
  title: string
  author: string
  category: Category
  description: string
  date: string
  blocks: Block[]
}

/**
 * Renders an article header plus its content blocks exactly as a reader sees
 * it. Shared by the Preview page (live draft) and article previews from cards.
 */
export default function ArticleRenderer({
  article,
}: {
  article: RenderableArticle
}) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <CategoryBadge category={article.category} />
        <h1 className={styles.title}>
          {article.title || 'Untitled article'}
        </h1>
        {article.description && (
          <p className={styles.description}>{article.description}</p>
        )}
        <div className={styles.meta}>
          <div className={styles.authorRow}>
            <Avatar name={article.author || 'Anonymous'} size={38} />
            <div>
              <div className={styles.authorName}>
                {article.author || 'Anonymous'}
              </div>
              <div className={styles.date}>{formatDate(article.date)}</div>
            </div>
          </div>
        </div>
      </header>

      <div className={styles.body}>
        {article.blocks
          .filter(
            (b) => b.type === 'divider' || b.content.trim().length > 0,
          )
          .map((block) => (
            <BlockRenderer key={block.id} block={block} />
          ))}
      </div>
    </article>
  )
}
