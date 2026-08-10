# Reelfetch

Reelfetch is a marketing-and-tool landing page for an Instagram video/Reel/photo/carousel downloader. It presents a single-page experience: paste a public Instagram link, get a preview thumbnail, and choose a quality tier to download.

The link-processing flow in this build is a **front-end simulation** — it validates the URL shape, then renders a realistic preview and download-option UI using generated sample data. It does not call Instagram's private APIs or scrape live content, since doing so directly conflicts with Instagram's Terms of Service. Wiring the UI to a real extraction service is a backend concern that can be added behind the same `Downloader` component.

## Tech stack

- TanStack Start (React 19, file-based routing via TanStack Router)
- Vite 7 for build/dev tooling
- Tailwind CSS 4 with CSS custom properties for the light/dark blue-and-white theme
- lucide-react for iconography
- Deployed on Netlify

## Structure

- `src/routes/__root.tsx` — document shell, SEO meta tags, font loading, and the inline dark-mode bootstrap script
- `src/routes/index.tsx` — the full landing page: header, hero + downloader, supported content, how it works, features, FAQ, footer
- `src/components/Downloader.tsx` — the link input, loading skeleton, and mock preview/result card
- `src/components/ThemeToggle.tsx` — light/dark mode switch, persisted to `localStorage`
- `src/components/FaqAccordion.tsx` — accessible expand/collapse FAQ list
- `src/styles.css` — theme tokens (`:root` / `[data-theme='dark']`) and animation keyframes

## Running locally

```bash
npm install
npm run dev
```

The dev server runs on port 3000 by default (Netlify CLI proxies it on 8888 when using `netlify dev`).

```bash
npm run build
```

builds the production bundle to `dist/client`.
