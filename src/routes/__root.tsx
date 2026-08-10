import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'Reelfetch — Download Instagram Videos, Reels & Photos in HD',
      },
      {
        name: 'description',
        content:
          'Paste any Instagram link and download videos, Reels, photos, or carousels in HD — free, fast, and no login required. Reelfetch never stores your links or media.',
      },
      {
        name: 'keywords',
        content:
          'instagram video downloader, instagram reels downloader, download instagram photo, instagram carousel downloader, save instagram video',
      },
      { name: 'theme-color', content: '#0b57d0' },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:title',
        content: 'Reelfetch — Download Instagram Videos, Reels & Photos in HD',
      },
      {
        property: 'og:description',
        content:
          'Paste a link, get your download. HD quality, no watermark, no account needed.',
      },
      { name: 'robots', content: 'index, follow' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('reelfetch-theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
