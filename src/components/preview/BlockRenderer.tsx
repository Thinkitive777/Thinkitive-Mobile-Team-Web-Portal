import type { Block } from '../../types'
import { slugify } from '../../utils/slug'
import CodeBlock from './CodeBlock'
import styles from './ArticleRenderer.module.css'

/** Split list-block content into non-empty lines (one item per line). */
function toItems(content: string): string[] {
  return content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

/** Renders one content block with reader-facing typography. */
export default function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case 'heading1':
      return (
        <h1 id={slugify(block.content)} className={styles.h1}>
          {block.content}
        </h1>
      )
    case 'heading2':
      return (
        <h2 id={slugify(block.content)} className={styles.h2}>
          {block.content}
        </h2>
      )
    case 'heading3':
      return (
        <h3 id={slugify(block.content)} className={styles.h3}>
          {block.content}
        </h3>
      )
    case 'paragraph':
      return <p className={styles.p}>{block.content}</p>
    case 'bulletList':
      return (
        <ul className={styles.ul}>
          {toItems(block.content).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )
    case 'numberedList':
      return (
        <ol className={styles.ol}>
          {toItems(block.content).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      )
    case 'quote':
      return <blockquote className={styles.quote}>{block.content}</blockquote>
    case 'divider':
      return <hr className={styles.divider} />
    case 'code':
      return <CodeBlock code={block.content} language={block.language} />
    default:
      return null
  }
}
