# AGENTS.md

This document orients AI agents and developers working on this codebase.

## Project overview

Reelfetch: a landing page for an Instagram video/Reel/photo/carousel downloader. Single route (`/`) composed of a hero with a link-input "downloader", a supported-content strip, a how-it-works section, a features grid, and an FAQ accordion. Built with TanStack Start and deployed on Netlify.

### Tech stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (utility classes + CSS variables for theming) |
| Icons | lucide-react |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory structure

```
├── public/
│   ├── favicon.ico
│   └── placeholder.png
├── src/
│   ├── components/
│   │   ├── Downloader.tsx    # Link input, loading skeleton, mock preview + download options
│   │   ├── FaqAccordion.tsx  # Expand/collapse FAQ list
│   │   └── ThemeToggle.tsx   # Light/dark toggle, persisted via localStorage key "reelfetch-theme"
│   ├── routes/
│   │   ├── __root.tsx        # Document shell, SEO meta, font links, dark-mode bootstrap script
│   │   └── index.tsx         # The entire landing page (all sections)
│   ├── router.tsx            # TanStack Router instance
│   └── styles.css            # Theme tokens + animation keyframes
├── netlify.toml               # Build command (vite build), publish dir (dist/client), dev proxy port
├── tsconfig.json               # @/* -> src/* path alias
└── vite.config.ts              # TanStack Start + Tailwind + Netlify Vite plugins
```

## Key concepts

### Important limitation: no real Instagram extraction

`Downloader.tsx` does **not** fetch real Instagram content. Instagram's platform terms prohibit unauthorized scraping/downloading of private API responses, so this build only validates the pasted URL's shape (`instagram.com/(p|reel|reels|tv|stories)/...`) and renders a deterministic, seeded mock preview (sample handle, caption, and file sizes derived from the URL string) so the full UX — loading skeleton, preview card, quality picker — is demonstrable. If a real extraction backend is ever added, it should sit behind a server function/API route and replace `buildPreview()`'s mock output with real metadata; keep the loading/error/success UI states in `Downloader.tsx` as-is.

### Theming

Colors are CSS custom properties defined on `:root` (light) and `[data-theme='dark']` in `src/styles.css`. `ThemeToggle` flips the `data-theme` attribute on `<html>` and persists the choice. `__root.tsx` includes an inline script that reads `localStorage`/`prefers-color-scheme` before hydration to avoid a light/dark flash.

### File-based routing

Routes live in `src/routes/`. `__root.tsx` is the shared shell; `index.tsx` is `/`. There is currently only one route.

## Conventions

- Components: PascalCase, one per file in `src/components/`
- Styling: Tailwind utility classes for layout/spacing; CSS variables (via inline `style`) for anything theme-dependent (colors, shadows) so light/dark stay in sync
- TypeScript strict mode; import paths use the `@/` alias for `src/*`
- Fonts: "Bricolage Grotesque" (display/headings, `.font-display`) + "Plus Jakarta Sans" (body), loaded via Google Fonts `<link>` tags in `__root.tsx`

## Development commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build to dist/client
```
