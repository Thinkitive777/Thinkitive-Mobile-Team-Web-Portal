import type { BlockType } from '../../types'

export interface BlockTypeMeta {
  type: BlockType
  label: string
  hint: string
}

/** Ordered list of block types offered in the editor's type menu. */
export const BLOCK_TYPES: BlockTypeMeta[] = [
  { type: 'heading1', label: 'Heading 1', hint: 'Large section title' },
  { type: 'heading2', label: 'Heading 2', hint: 'Section title' },
  { type: 'heading3', label: 'Heading 3', hint: 'Subsection title' },
  { type: 'paragraph', label: 'Body Text', hint: 'Plain paragraph' },
  { type: 'bulletList', label: 'Bullet List', hint: 'One item per line' },
  { type: 'numberedList', label: 'Numbered List', hint: 'One item per line' },
  { type: 'quote', label: 'Quote', hint: 'Highlighted callout' },
  { type: 'divider', label: 'Divider', hint: 'Horizontal rule' },
  { type: 'code', label: 'Code Block', hint: 'Syntax-highlighted code' },
]

export function labelFor(type: BlockType): string {
  return BLOCK_TYPES.find((b) => b.type === type)?.label ?? type
}

/** Placeholder text shown in the editable area per block type. */
export function placeholderFor(type: BlockType): string {
  switch (type) {
    case 'heading1':
      return 'Heading 1'
    case 'heading2':
      return 'Heading 2'
    case 'heading3':
      return 'Heading 3'
    case 'bulletList':
      return 'List item\nAnother item'
    case 'numberedList':
      return 'First step\nSecond step'
    case 'quote':
      return 'A memorable takeaway…'
    case 'code':
      return '// Write your code here'
    default:
      return "Start writing, or press '+' to add a block…"
  }
}
