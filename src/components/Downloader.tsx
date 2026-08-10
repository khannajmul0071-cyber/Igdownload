import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Clapperboard,
  Download,
  ImageIcon,
  Layers,
  Link2,
  Loader2,
  ShieldCheck,
} from 'lucide-react'

type ContentKind = 'Reel' | 'Video Post' | 'Photo Post' | 'Carousel' | 'IGTV'

interface PreviewResult {
  kind: ContentKind
  handle: string
  caption: string
  duration: string | null
  slides: number
  sizes: Array<{ label: string; weight: string }>
}

const INSTAGRAM_LINK_PATTERN =
  /^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv|stories)\/[A-Za-z0-9_\-./]+/i

const SAMPLE_HANDLES = [
  'marlowe.builds',
  'northfork.coffee',
  'petra.runs',
  'the.saltyard',
  'orenwood.studio',
]

const SAMPLE_CAPTIONS = [
  'shot this at 5:52am before the light turned flat — worth the alarm',
  'day 3 of testing the new lens, still not sold on the vignette',
  'the sourdough finally proofed right. six tries later.',
  'small batch, big mess. kitchen looked like a flour bomb went off',
  'closing out the season with the crew — see you in spring',
]

function classifyLink(url: string): ContentKind {
  if (/\/reel/i.test(url)) return 'Reel'
  if (/\/tv\//i.test(url)) return 'IGTV'
  if (/\/stories\//i.test(url)) return 'Video Post'
  const seed = url.length % 4
  if (seed === 0) return 'Photo Post'
  if (seed === 1) return 'Carousel'
  return 'Video Post'
}

function buildPreview(url: string): PreviewResult {
  const kind = classifyLink(url)
  const seed = Array.from(url).reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const handle = SAMPLE_HANDLES[seed % SAMPLE_HANDLES.length]
  const caption = SAMPLE_CAPTIONS[seed % SAMPLE_CAPTIONS.length]
  const isVideo = kind === 'Reel' || kind === 'Video Post' || kind === 'IGTV'
  const slides = kind === 'Carousel' ? 3 + (seed % 4) : 1

  return {
    kind,
    handle,
    caption,
    duration: isVideo ? `0:${18 + (seed % 40)}` : null,
    slides,
    sizes: isVideo
      ? [
          { label: 'HD · 1080p MP4', weight: `${(4.8 + (seed % 9) / 3).toFixed(1)} MB` },
          { label: 'SD · 480p MP4', weight: `${(1.6 + (seed % 5) / 3).toFixed(1)} MB` },
          { label: 'Audio only · M4A', weight: `${(0.8 + (seed % 3) / 4).toFixed(1)} MB` },
        ]
      : [
          { label: 'Original · JPG', weight: `${(1.9 + (seed % 6) / 4).toFixed(1)} MB` },
          { label: 'Compressed · JPG', weight: `${(0.6 + (seed % 4) / 5).toFixed(1)} MB` },
        ],
  }
}

const kindIcon: Record<ContentKind, typeof Clapperboard> = {
  Reel: Clapperboard,
  'Video Post': Clapperboard,
  IGTV: Clapperboard,
  'Photo Post': ImageIcon,
  Carousel: Layers,
}

export function Downloader() {
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'ready'>('idle')
  const [result, setResult] = useState<PreviewResult | null>(null)

  const KindIcon = result ? kindIcon[result.kind] : Clapperboard

  const placeholderTint = useMemo(() => {
    const palette = ['#0b57d0', '#2f7dfa', '#08245c', '#63c7ff']
    if (!result) return palette[0]
    const seed = result.handle.length + result.caption.length
    return palette[seed % palette.length]
  }, [result])

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const trimmed = url.trim()

    if (!INSTAGRAM_LINK_PATTERN.test(trimmed)) {
      setStatus('error')
      setResult(null)
      return
    }

    setStatus('loading')
    window.setTimeout(() => {
      setResult(buildPreview(trimmed))
      setStatus('ready')
    }, 950)
  }

  function handlePaste() {
    navigator.clipboard
      ?.readText()
      .then((text) => {
        if (text) setUrl(text)
      })
      .catch(() => {
        /* clipboard permission denied — user can paste manually */
      })
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="relative flex flex-col gap-3 rounded-[28px] border p-2.5 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:p-3"
        style={{ background: 'var(--paper-raised)', borderColor: 'var(--line)' }}
      >
        <div className="flex flex-1 items-center gap-3 rounded-[20px] px-4 py-3.5">
          <Link2 className="h-5 w-5 flex-shrink-0" style={{ color: 'var(--blue-500)' }} />
          <input
            value={url}
            onChange={(event) => {
              setUrl(event.target.value)
              if (status !== 'idle') setStatus('idle')
            }}
            type="text"
            inputMode="url"
            placeholder="Paste an Instagram video, Reel, photo, or carousel link"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-current"
            style={{ color: 'var(--ink)' }}
          />
          {!url && (
            <button
              type="button"
              onClick={handlePaste}
              className="hidden flex-shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold sm:block"
              style={{ borderColor: 'var(--line)', color: 'var(--ink-soft)' }}
            >
              Paste
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex items-center justify-center gap-2 rounded-[20px] px-7 py-4 text-[15px] font-semibold text-white transition-transform active:scale-[0.97] disabled:opacity-70 sm:min-w-[168px]"
          style={{
            background: 'linear-gradient(135deg, var(--blue-600), var(--blue-500))',
            boxShadow: '0 14px 30px -10px rgba(11, 87, 208, 0.55)',
          }}
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Fetching
            </>
          ) : (
            <>
              <Download className="h-4 w-4" /> Download
            </>
          )}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 px-2 text-xs" style={{ color: 'var(--ink-soft)' }}>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} /> No login required
        </span>
        <span>·</span>
        <span>Links are processed and discarded, never stored</span>
        <span>·</span>
        <span>Free for unlimited downloads</span>
      </div>

      {status === 'error' && (
        <div
          className="mt-5 flex animate-rise items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm"
          style={{ borderColor: '#f3b7b7', background: 'rgba(217, 68, 68, 0.06)', color: '#b3312c' }}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <p>
            That doesn&apos;t look like a public Instagram link. Copy the &quot;Copy Link&quot; URL from the
            post&apos;s share menu — it should look like instagram.com/reel/…
          </p>
        </div>
      )}

      {status === 'loading' && (
        <div
          className="mt-6 grid grid-cols-1 gap-5 rounded-3xl border p-5 sm:grid-cols-[220px_1fr]"
          style={{ borderColor: 'var(--line)', background: 'var(--paper-raised)' }}
        >
          <div className="skeleton-shimmer aspect-[4/5] rounded-2xl" />
          <div className="flex flex-col gap-3 py-1">
            <div className="skeleton-shimmer h-4 w-2/5 rounded-full" />
            <div className="skeleton-shimmer h-3 w-full rounded-full" />
            <div className="skeleton-shimmer h-3 w-4/5 rounded-full" />
            <div className="mt-3 flex flex-col gap-2">
              <div className="skeleton-shimmer h-11 rounded-xl" />
              <div className="skeleton-shimmer h-11 rounded-xl" />
            </div>
          </div>
        </div>
      )}

      {status === 'ready' && result && (
        <div
          className="mt-6 grid animate-rise grid-cols-1 gap-6 rounded-3xl border p-5 sm:grid-cols-[220px_1fr] sm:p-6"
          style={{ borderColor: 'var(--line)', background: 'var(--paper-raised)', boxShadow: 'var(--shadow-soft)' }}
        >
          <div
            className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl"
            style={{
              background: `linear-gradient(155deg, ${placeholderTint}, var(--blue-900))`,
            }}
          >
            <KindIcon className="h-12 w-12 text-white/85" />
            {result.duration && (
              <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white">
                {result.duration}
              </span>
            )}
            {result.kind === 'Carousel' && (
              <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white">
                1/{result.slides}
              </span>
            )}
            <span
              className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
              style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(4px)' }}
            >
              {result.kind}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                @{result.handle}
              </p>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                &ldquo;{result.caption}&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {result.sizes.map((size, index) => (
                <button
                  key={size.label}
                  type="button"
                  className="group flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors"
                  style={{
                    borderColor: index === 0 ? 'var(--blue-500)' : 'var(--line)',
                    background: index === 0 ? 'var(--blue-50)' : 'transparent',
                    color: 'var(--ink)',
                  }}
                >
                  <span className="flex items-center gap-2">
                    {size.label}
                    {index === 0 && (
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
                        style={{ background: 'var(--blue-600)' }}
                      >
                        Best
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-2" style={{ color: 'var(--ink-soft)' }}>
                    {size.weight}
                    <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
