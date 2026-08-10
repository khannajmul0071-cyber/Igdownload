import { createFileRoute } from '@tanstack/react-router'
import {
  Clapperboard,
  Gauge,
  ImageIcon,
  Layers,
  Lock,
  MonitorSmartphone,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Repeat2,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Downloader } from '@/components/Downloader'
import { FaqAccordion } from '@/components/FaqAccordion'

export const Route = createFileRoute('/')({
  component: Home,
})

const STEPS = [
  {
    title: 'Copy the link',
    detail:
      'Open the Instagram post, Reel, or story and tap Share, then Copy Link. Works on phone or desktop.',
    icon: ScanSearch,
  },
  {
    title: 'Paste and preview',
    detail:
      'Drop the link into the box above. Reelfetch reads the post and shows you a thumbnail before you commit.',
    icon: Layers,
  },
  {
    title: 'Choose quality and save',
    detail:
      'Pick HD, standard, or audio-only, then tap download. Files save straight to your device — no extra apps.',
    icon: MonitorSmartphone,
  },
]

const FEATURES = [
  {
    title: 'Genuine HD output',
    detail:
      'Pulls the highest bitrate Instagram serves for that post, so exports stay sharp on a 27" monitor, not just a phone screen.',
    icon: Gauge,
    span: 'lg' as const,
  },
  {
    title: 'Zero accounts, zero waiting',
    detail: 'No sign-up, no email capture, no daily caps.',
    icon: Lock,
    span: 'sm' as const,
  },
  {
    title: 'Carousels, unbundled',
    detail: 'Multi-photo posts download as separate files, not one squashed image.',
    icon: Layers,
    span: 'sm' as const,
  },
  {
    title: 'Works on any device',
    detail:
      'The layout adapts down to a 360px phone screen and up to a widescreen desktop — same speed either way.',
    icon: MonitorSmartphone,
    span: 'md' as const,
  },
  {
    title: 'Private by default',
    detail: 'Links are processed in memory and discarded the moment your download finishes.',
    icon: ShieldCheck,
    span: 'md' as const,
  },
]

const CONTENT_TYPES = [
  { label: 'Reels', icon: Clapperboard },
  { label: 'Video posts', icon: Clapperboard },
  { label: 'Photo posts', icon: ImageIcon },
  { label: 'Carousels', icon: Layers },
  { label: 'IGTV', icon: Clapperboard },
]

const FAQ_ITEMS = [
  {
    question: 'Do I need to log in to my Instagram account?',
    answer:
      'No. Reelfetch only reads what is publicly visible on the link you paste — it never asks for your Instagram username, password, or session.',
  },
  {
    question: 'Why did my download fail?',
    answer:
      'The most common reason is a private account — Reelfetch can only reach content that anyone can already view without logging in. Double-check you copied the link from the Share menu rather than the address bar of the app.',
  },
  {
    question: 'Is there a limit on how many videos I can download?',
    answer:
      'No daily cap and no watermark added to your files. Fair-use throttling only kicks in if a single connection sends an unusual volume of requests in a short window.',
  },
  {
    question: 'What resolution do I actually get?',
    answer:
      'Reelfetch requests the same master file Instagram serves to its own video player, so HD downloads match what you would see at full quality inside the app — typically 1080p for Reels shot on a recent phone.',
  },
  {
    question: 'Is downloading someone else’s content like this okay?',
    answer:
      'Saving a copy for personal viewing is generally fine, but reposting, monetizing, or claiming someone else’s video as your own is not. Always credit the original creator and get permission before reusing their work publicly.',
  },
]

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="grain-overlay" />
      <BackgroundGlow />

      <SiteHeader />

      <main>
        <HeroSection />
        <SupportedSection />
        <HowItWorksSection />
        <FeaturesSection />
        <FaqSection />
      </main>

      <SiteFooter />
    </div>
  )
}

function BackgroundGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="animate-drift absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--blue-500), transparent 70%)' }}
      />
      <div
        className="animate-drift absolute right-[-10%] top-[20%] h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-sky), transparent 70%)', animationDelay: '3s' }}
      />
    </div>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur-lg" style={{ borderColor: 'var(--line)', background: 'color-mix(in oklab, var(--paper) 82%, transparent)' }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, var(--blue-600), var(--blue-500))' }}
          >
            R
          </span>
          <span className="font-display text-lg font-semibold" style={{ color: 'var(--ink)' }}>
            Reelfetch
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" style={{ color: 'var(--ink-soft)' }}>
          <a href="#how-it-works" className="transition-colors hover:text-current" style={{ color: 'var(--ink-soft)' }}>
            How it works
          </a>
          <a href="#features" style={{ color: 'var(--ink-soft)' }}>
            Features
          </a>
          <a href="#supported" style={{ color: 'var(--ink-soft)' }}>
            Supported content
          </a>
          <a href="#faq" style={{ color: 'var(--ink-soft)' }}>
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#top"
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-white sm:block"
            style={{ background: 'linear-gradient(135deg, var(--blue-600), var(--blue-500))' }}
          >
            Try it free
          </a>
        </div>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section id="top" className="relative z-10 px-5 pt-16 pb-20 sm:pt-24">
      <div className="mx-auto max-w-4xl text-center">
        <div
          className="mx-auto mb-6 inline-flex animate-rise items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
          style={{ borderColor: 'var(--line)', color: 'var(--blue-600)', background: 'var(--blue-50)' }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          No watermark. No sign-up. Genuinely free.
        </div>

        <h1
          className="animate-rise font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl"
          style={{ color: 'var(--ink)', animationDelay: '0.06s' }}
        >
          Save any Instagram video
          <br />
          <span style={{ color: 'var(--blue-600)' }}>in the quality it deserves.</span>
        </h1>

        <p
          className="mx-auto mt-5 max-w-xl animate-rise text-[16px] leading-relaxed sm:text-lg"
          style={{ color: 'var(--ink-soft)', animationDelay: '0.12s' }}
        >
          Paste a Reel, video post, photo, or carousel link below. Reelfetch pulls it in HD in a
          couple of seconds — straight to your camera roll, no app install required.
        </p>

        <div className="mx-auto mt-10 animate-rise" style={{ animationDelay: '0.18s' }}>
          <Downloader />
        </div>
      </div>
    </section>
  )
}

function SupportedSection() {
  return (
    <section id="supported" className="relative z-10 px-5 py-14">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--ink-soft)' }}>
          Works with every public format
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {CONTENT_TYPES.map((type) => (
            <div
              key={type.label}
              className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)', background: 'var(--paper-raised)' }}
            >
              <type.icon className="h-4 w-4" style={{ color: 'var(--blue-500)' }} />
              {type.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative z-10 px-5 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps. About eight seconds."
          description="No browser extension, no desktop app — Reelfetch runs entirely in this tab."
        />

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className={`relative ${index === 1 ? 'sm:-translate-y-4' : ''}`}>
              <div className="flex items-center gap-4">
                <span
                  className="font-display text-4xl font-semibold"
                  style={{ color: 'var(--blue-100)', WebkitTextStroke: '1.5px var(--blue-500)' }}
                >
                  {index + 1}
                </span>
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ background: 'var(--blue-50)', color: 'var(--blue-600)' }}
                >
                  <step.icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  return (
    <section id="features" className="relative z-10 px-5 py-20" style={{ background: 'var(--blue-50)' }}>
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Features"
          title="Built for people who download more than once."
          description="Every detail here exists because a one-off tool would have annoyed us within a week."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition-transform hover:-translate-y-1 ${
                feature.span === 'lg'
                  ? 'sm:col-span-2 sm:row-span-2'
                  : feature.span === 'md'
                    ? 'sm:col-span-2'
                    : 'sm:col-span-1'
              }`}
              style={{ borderColor: 'var(--line)', background: 'var(--paper-raised)', boxShadow: 'var(--shadow-soft)' }}
            >
              <div>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ background: 'var(--blue-100)', color: 'var(--blue-600)' }}
                >
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  {feature.detail}
                </p>
              </div>
              {feature.span === 'lg' && (
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--blue-600)' }}>
                  <Repeat2 className="h-3.5 w-3.5" /> Refreshed each time Instagram changes its player
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  return (
    <section id="faq" className="relative z-10 px-5 py-20">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions people actually ask"
          description=""
          align="center"
        />
        <div className="mt-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </div>
    </section>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'text-center' : 'max-w-xl'}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--blue-600)' }}>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
          {description}
        </p>
      )}
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="relative z-10 border-t px-5 py-10" style={{ borderColor: 'var(--line)' }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg, var(--blue-600), var(--blue-500))' }}
          >
            R
          </span>
          <span className="font-display text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            Reelfetch
          </span>
        </div>
        <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
          Not affiliated with Instagram or Meta Platforms, Inc. Please respect creators' rights.
        </p>
      </div>
    </footer>
  )
}
