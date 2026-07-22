import type { Block, BlockType } from '../../types'
import EditorBlock from './EditorBlock'
import styles from './BlockEditor.module.css'

interface Props {
  blocks: Block[]
  onChange: (blocks: Block[]) => void
}

/** Generate a reasonably-unique block id for a freshly inserted block. */
function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `block-${crypto.randomUUID()}`
  }
  return `block-${Date.now()}-${Math.floor(Math.random() * 1e6)}`
}

function makeBlock(type: BlockType = 'paragraph'): Block {
  return {
    id: newId(),
    type,
    content: '',
    ...(type === 'code' ? { language: 'swift' } : {}),
  }
}

/**
 * The block-based writing surface. Blocks live in the parent's state; this
 * component only emits new arrays via onChange, keeping it fully controlled.
 */
export default function BlockEditor({ blocks, onChange }: Props) {
  const patchBlock = (index: number, patch: Partial<Block>) => {
    const next = blocks.map((b, i) => {
      if (i !== index) return b
      const merged = { ...b, ...patch }
      // Ensure code blocks always carry a language; drop it otherwise.
      if (merged.type === 'code' && !merged.language) merged.language = 'swift'
      if (merged.type !== 'code') delete merged.language
      return merged
    })
    onChange(next)
  }

  const deleteBlock = (index: number) => {
    if (blocks.length === 1) return
    onChange(blocks.filter((_, i) => i !== index))
  }

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir
    if (target < 0 || target >= blocks.length) return
    const next = [...blocks]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }

  const addBelow = (index: number) => {
    const next = [...blocks]
    next.splice(index + 1, 0, makeBlock())
    onChange(next)
  }

  const addAtEnd = (type: BlockType) => {
    onChange([...blocks, makeBlock(type)])
  }

  return (
    <div className={styles.editor}>
      <div className={styles.blocks}>
        {blocks.map((block, i) => (
          <EditorBlock
            key={block.id}
            block={block}
            index={i}
            total={blocks.length}
            onChange={(patch) => patchBlock(i, patch)}
            onDelete={() => deleteBlock(i)}
            onMoveUp={() => move(i, -1)}
            onMoveDown={() => move(i, 1)}
            onAddBelow={() => addBelow(i)}
          />
        ))}
      </div>

      <div className={styles.addBar}>
        <span className={styles.addLabel}>Add block:</span>
        <div className={styles.addButtons}>
          <button onClick={() => addAtEnd('paragraph')}>Text</button>
          <button onClick={() => addAtEnd('heading2')}>Heading</button>
          <button onClick={() => addAtEnd('bulletList')}>List</button>
          <button onClick={() => addAtEnd('code')}>Code</button>
          <button onClick={() => addAtEnd('quote')}>Quote</button>
          <button onClick={() => addAtEnd('divider')}>Divider</button>
        </div>
      </div>
    </div>
  )
}
