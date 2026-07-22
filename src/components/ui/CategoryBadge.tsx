import type { Category } from '../../types'
import styles from './CategoryBadge.module.css'

interface Props {
  category: Category
  size?: 'sm' | 'md'
}

/** A small pill showing an article's category. Color is deterministic per name. */
export default function CategoryBadge({ category, size = 'md' }: Props) {
  return (
    <span
      className={`${styles.badge} ${styles[size]}`}
      data-hue={hueFor(category)}
    >
      {category}
    </span>
  )
}

/** Map a category to one of a few muted hues for subtle visual grouping. */
function hueFor(category: Category): string {
  const hues = ['blue', 'violet', 'teal', 'amber', 'rose', 'slate']
  let sum = 0
  for (let i = 0; i < category.length; i++) sum += category.charCodeAt(i)
  return hues[sum % hues.length]
}
