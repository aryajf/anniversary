# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js version

This project runs **Next.js 16.2.6** with **React 19.2.4**. This is newer than most training data and has breaking changes. Before writing or modifying any Next.js code (routing, data fetching, `params`/`searchParams`, caching, metadata, server/client components, config), read the relevant guide under `node_modules/next/dist/docs/` (`01-app/` for the App Router). Do not rely on remembered APIs.

## Commands

```bash
npm run dev     # Start dev server at http://localhost:3000
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # ESLint (flat config)
```

There is no test setup yet.

## Architecture

- **App Router** under [app/](app/). [app/layout.tsx](app/layout.tsx) is the root layout (loads Geist fonts via `next/font/google`, sets html/body shell); [app/page.tsx](app/page.tsx) is the home route. Server Components by default — add `"use client"` only when needed.
- **Styling: Tailwind CSS v4**, configured entirely in CSS. There is no `tailwind.config.*` — design tokens (colors, fonts) are declared with `@theme` in [app/globals.css](app/globals.css), and `@tailwindcss/postcss` wires it up via [postcss.config.mjs](postcss.config.mjs). Add theme variables there rather than creating a JS config.
- **Dark mode** is driven by `prefers-color-scheme` (CSS variables in globals.css plus `dark:` utility variants), not a class toggle.
- **Import alias**: `@/*` maps to the repo root (see [tsconfig.json](tsconfig.json)). TypeScript is `strict`.
- Static assets live in [public/](public/) and are served from `/`.
