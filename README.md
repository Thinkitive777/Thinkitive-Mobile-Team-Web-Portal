# Mobile Team Knowledge Portal

A clean, minimal **knowledge-sharing portal** for a Mobile Development Team — a
documentation platform where developers can write and organize technical
articles (Swift, SwiftUI, UIKit, React Native, Kotlin, Android, Architecture,
CI/CD, BLE, HealthKit, and more).

The design is professional and distraction-free: soft blue accents, slate-gray
text, white surfaces, rounded cards, soft shadows, generous whitespace, and a
clear typography hierarchy — with an optional dark mode.

> **Frontend only.** No backend, database, API calls, authentication, or
> persistent storage. All content comes from static mock data, and articles you
> write live in memory for the session only.

## Tech stack

- **React 18 + TypeScript**
- **Vite** for dev/build tooling
- **React Router** for navigation
- **react-syntax-highlighter** (Prism) for code highlighting
- **CSS Modules** + CSS custom properties for theming (light/dark)

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Features

- **Landing page** — hero, "why this exists" about section, featured topic
  cards, and a call-to-action.
- **Topics page** — responsive article cards with hover animations, a
  frontend-only search bar, and category filter chips.
- **Write Article** — a Notion-style **block editor**: Heading 1–3, Body Text,
  Bullet/Numbered lists, Quote, Divider, and Code Block. Blocks can be
  reordered, inserted, and deleted. Metadata fields (author, topic, category,
  description) plus an auto-filled read-only date.
- **Code blocks** — language selector, Prism syntax highlighting, line numbers,
  a copy button, monospace fonts, and a dark background in both themes.
- **Article preview** — renders the article exactly as a reader sees it, with a
  Table of Contents generated from headings and active-section highlighting.
- **Dark mode** — a frontend-only theme toggle, seeded from the OS preference.

## Project structure

```
src/
  components/
    articles/   ArticleCard, SearchBar, CategoryChips
    editor/     BlockEditor, EditorBlock, AutoTextarea, blockTypes
    layout/     Navbar, Footer
    preview/    ArticleRenderer, BlockRenderer, CodeBlock, TableOfContents
    ui/         Button, CategoryBadge, Avatar, ThemeToggle
  context/      ThemeContext (dark mode), DraftContext (write → preview)
  data/         articles (mock content), categories
  pages/        Landing, Topics, WriteArticle, Preview
  types/        shared domain types
  utils/        date/slug/format helpers
```

All article content is mock data in `src/data/articles.ts`.
