import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Block, Category } from '../types'

/** The in-memory draft shared between the Write page and the Preview page. */
export interface Draft {
  author: string
  title: string
  category: Category
  description: string
  date: string
  blocks: Block[]
}

interface DraftContextValue {
  draft: Draft
  setDraft: (draft: Draft) => void
}

const today = (): string => {
  // Local ISO date (YYYY-MM-DD) without pulling in a date library.
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const createEmptyDraft = (): Draft => ({
  author: '',
  title: '',
  category: 'Swift',
  description: '',
  date: today(),
  blocks: [{ id: 'block-1', type: 'paragraph', content: '' }],
})

const DraftContext = createContext<DraftContextValue | undefined>(undefined)

/**
 * Holds the article currently being written so the Preview route can render it.
 * State is in-memory only — refreshing the page resets the draft, which is the
 * intended behavior for this frontend-only portal.
 */
export function DraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(createEmptyDraft)

  const value = useMemo(() => ({ draft, setDraft }), [draft])

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDraft(): DraftContextValue {
  const ctx = useContext(DraftContext)
  if (!ctx) throw new Error('useDraft must be used within a DraftProvider')
  return ctx
}
