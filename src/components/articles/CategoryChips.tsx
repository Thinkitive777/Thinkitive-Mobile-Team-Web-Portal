import type { Category } from '../../types'
import { FILTER_CHIPS } from '../../data/categories'
import styles from './CategoryChips.module.css'

interface Props {
  active: Category | 'All'
  onChange: (category: Category | 'All') => void
}

/** Horizontal, scrollable filter chips for the Topics page. */
export default function CategoryChips({ active, onChange }: Props) {
  const chips: (Category | 'All')[] = ['All', ...FILTER_CHIPS]

  return (
    <div className={styles.chips} role="tablist" aria-label="Filter by category">
      {chips.map((chip) => (
        <button
          key={chip}
          role="tab"
          aria-selected={active === chip}
          className={styles.chip}
          data-active={active === chip}
          onClick={() => onChange(chip)}
        >
          {chip}
        </button>
      ))}
    </div>
  )
}
