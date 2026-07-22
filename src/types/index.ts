/**
 * Shared domain types for the Mobile Team Knowledge Portal.
 * Everything is frontend-only — these describe the shape of the mock data
 * and the in-memory article draft produced by the writing editor.
 */

export type Category =
  | 'Swift'
  | 'UIKit'
  | 'SwiftUI'
  | 'React Native'
  | 'Kotlin'
  | 'Android'
  | 'iOS'
  | 'Architecture'
  | 'Design Patterns'
  | 'API Integration'
  | 'Authentication'
  | 'CI/CD'
  | 'Fastlane'
  | 'Firebase'
  | 'HealthKit'
  | 'BLE'
  | 'AI'
  | 'Testing'
  | 'Debugging'
  | 'Performance'
  | 'Others'

/** The block types supported by the Notion-style editor. */
export type BlockType =
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'paragraph'
  | 'bulletList'
  | 'numberedList'
  | 'quote'
  | 'divider'
  | 'code'

/** A single unit of content inside an article. */
export interface Block {
  id: string
  type: BlockType
  /** Plain text content. For list blocks each line is a list item. */
  content: string
  /** Only present for `code` blocks — the selected language for highlighting. */
  language?: string
}

/** Metadata that sits above the block content of an article. */
export interface ArticleMeta {
  author: string
  title: string
  category: Category
  description: string
  date: string
}

/** A complete article — metadata plus an ordered list of content blocks. */
export interface Article extends ArticleMeta {
  id: string
  readTime: number
  blocks: Block[]
}
