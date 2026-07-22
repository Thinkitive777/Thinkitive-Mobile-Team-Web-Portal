import { useState } from 'react'
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import swift from 'react-syntax-highlighter/dist/esm/languages/prism/swift'
import objectivec from 'react-syntax-highlighter/dist/esm/languages/prism/objectivec'
import kotlin from 'react-syntax-highlighter/dist/esm/languages/prism/kotlin'
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java'
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx'
import dart from 'react-syntax-highlighter/dist/esm/languages/prism/dart'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import ruby from 'react-syntax-highlighter/dist/esm/languages/prism/ruby'
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python'
import { CODE_LANGUAGES } from '../../data/categories'
import styles from './CodeBlock.module.css'

// Register only the languages offered by the editor's language selector so the
// bundle stays lean instead of shipping every Prism grammar.
SyntaxHighlighter.registerLanguage('swift', swift)
SyntaxHighlighter.registerLanguage('objectivec', objectivec)
SyntaxHighlighter.registerLanguage('kotlin', kotlin)
SyntaxHighlighter.registerLanguage('java', java)
SyntaxHighlighter.registerLanguage('typescript', typescript)
SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('tsx', tsx)
SyntaxHighlighter.registerLanguage('dart', dart)
SyntaxHighlighter.registerLanguage('bash', bash)
SyntaxHighlighter.registerLanguage('yaml', yaml)
SyntaxHighlighter.registerLanguage('json', json)
SyntaxHighlighter.registerLanguage('ruby', ruby)
SyntaxHighlighter.registerLanguage('python', python)

interface Props {
  code: string
  language?: string
}

/**
 * A syntax-highlighted code block with a language label, line numbers, and a
 * copy-to-clipboard button. Always dark, in both themes, so code stands out.
 */
export default function CodeBlock({ code, language = 'text' }: Props) {
  const [copied, setCopied] = useState(false)

  const label =
    CODE_LANGUAGES.find((l) => l.value === language)?.label ?? language

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* Clipboard unavailable — silently ignore in this frontend demo. */
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.dots} aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <span className={styles.lang}>{label}</span>
        <button className={styles.copy} onClick={copy} aria-label="Copy code">
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h10" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        showLineNumbers
        wrapLongLines={false}
        customStyle={{
          margin: 0,
          padding: '18px 16px',
          background: 'transparent',
          fontSize: '0.86rem',
        }}
        lineNumberStyle={{
          minWidth: '2.4em',
          paddingRight: '1em',
          color: '#4b5675',
          userSelect: 'none',
        }}
        codeTagProps={{
          style: {
            fontFamily:
              "'JetBrains Mono', 'SF Mono', 'Fira Code', Menlo, Consolas, monospace",
          },
        }}
      >
        {code || '// empty code block'}
      </SyntaxHighlighter>
    </div>
  )
}
