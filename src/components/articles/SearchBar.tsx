import styles from './SearchBar.module.css'

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

/** Controlled search input used to filter sample articles on the frontend. */
export default function SearchBar({ value, onChange, placeholder }: Props) {
  return (
    <div className={styles.wrap}>
      <svg
        className={styles.icon}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="text"
        className={styles.input}
        value={value}
        placeholder={placeholder ?? 'Search articles…'}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search articles"
      />
      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
