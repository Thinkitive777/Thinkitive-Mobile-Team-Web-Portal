import type { Block, BlockType } from '../../types'
import { CODE_LANGUAGES } from '../../data/categories'
import { BLOCK_TYPES, placeholderFor } from './blockTypes'
import AutoTextarea from './AutoTextarea'
import styles from './EditorBlock.module.css'

interface Props {
  block: Block
  index: number
  total: number
  onChange: (patch: Partial<Block>) => void
  onDelete: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  onAddBelow: () => void
}

export default function EditorBlock({
  block,
  index,
  total,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
  onAddBelow,
}: Props) {
  return (
    <div className={styles.block} data-type={block.type}>
      {/* Controls gutter */}
      <div className={styles.gutter}>
        <div className={styles.moveGroup}>
          <button
            className={styles.iconBtn}
            onClick={onMoveUp}
            disabled={index === 0}
            aria-label="Move block up"
            title="Move up"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 15 6-6 6 6" />
            </svg>
          </button>
          <button
            className={styles.iconBtn}
            onClick={onMoveDown}
            disabled={index === total - 1}
            aria-label="Move block down"
            title="Move down"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Type + content */}
      <div className={styles.content}>
        <div className={styles.toolbar}>
          <select
            className={styles.typeSelect}
            value={block.type}
            onChange={(e) =>
              onChange({ type: e.target.value as BlockType })
            }
            aria-label="Block type"
          >
            {BLOCK_TYPES.map((t) => (
              <option key={t.type} value={t.type}>
                {t.label}
              </option>
            ))}
          </select>

          {block.type === 'code' && (
            <select
              className={styles.langSelect}
              value={block.language ?? 'swift'}
              onChange={(e) => onChange({ language: e.target.value })}
              aria-label="Code language"
            >
              {CODE_LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          )}

          <div className={styles.spacer} />

          <button
            className={styles.iconBtn}
            onClick={onAddBelow}
            aria-label="Add block below"
            title="Add block below"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <button
            className={`${styles.iconBtn} ${styles.danger}`}
            onClick={onDelete}
            disabled={total === 1}
            aria-label="Delete block"
            title="Delete block"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            </svg>
          </button>
        </div>

        {block.type === 'divider' ? (
          <div className={styles.dividerPreview} aria-hidden>
            <span />
            <em>Divider</em>
            <span />
          </div>
        ) : (
          <AutoTextarea
            className={`${styles.textarea} ${
              block.type === 'code' ? styles.codeArea : ''
            } ${styles[`t_${block.type}`] ?? ''}`}
            value={block.content}
            placeholder={placeholderFor(block.type)}
            spellCheck={block.type !== 'code'}
            onChange={(e) => onChange({ content: e.target.value })}
          />
        )}
      </div>
    </div>
  )
}
