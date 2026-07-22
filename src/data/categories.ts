import type { Category } from '../types'

/**
 * The full list of categories used across the editor and topic filters.
 * The subset used as filter chips on the Topics page is derived below.
 */
export const CATEGORIES: Category[] = [
  'Swift',
  'UIKit',
  'SwiftUI',
  'React Native',
  'Kotlin',
  'Android',
  'iOS',
  'Architecture',
  'Design Patterns',
  'API Integration',
  'Authentication',
  'CI/CD',
  'Fastlane',
  'Firebase',
  'HealthKit',
  'BLE',
  'AI',
  'Testing',
  'Debugging',
  'Performance',
  'Others',
]

/** The compact set of filter chips shown on the Topics page. */
export const FILTER_CHIPS: Category[] = [
  'Swift',
  'UIKit',
  'SwiftUI',
  'React Native',
  'Kotlin',
  'Android',
  'Architecture',
  'Testing',
  'API Integration',
  'Others',
]

/** Languages offered by the code-block language selector. */
export const CODE_LANGUAGES: { label: string; value: string }[] = [
  { label: 'Swift', value: 'swift' },
  { label: 'Objective-C', value: 'objectivec' },
  { label: 'Kotlin', value: 'kotlin' },
  { label: 'Java', value: 'java' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'JSX / TSX', value: 'tsx' },
  { label: 'Dart', value: 'dart' },
  { label: 'Bash / Shell', value: 'bash' },
  { label: 'YAML', value: 'yaml' },
  { label: 'JSON', value: 'json' },
  { label: 'Ruby', value: 'ruby' },
  { label: 'Python', value: 'python' },
  { label: 'Plain Text', value: 'text' },
]
