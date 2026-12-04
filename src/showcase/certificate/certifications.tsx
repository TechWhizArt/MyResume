import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

import PixelCard from './PixelCard'
import './certifications.css'

type Accolade = {
  type: string                       // small pill at the top of the card
  title: [string, string]            // two lines
  note: string
  icon: string                       // text shown in the medal (ignored when `count` is set)
  iconKind: 'mono' | 'serif' | 'glyph'
  count?: { to: number; suffix: string } // counts up inside the medal when the section scrolls into view
  accent: string                     // colour of the pixels, medal and button on this card
  ticker: string                     // text for the scrolling strip under the heading
  link: { href: string; label: string; platform: string }
}

// EDIT HERE: paste your real links into `href` (Google Drive, LinkedIn, LeetCode profile, Credly...).
// Add, remove or reorder cards freely; the grid, the ticker and the phone carousel follow this list.
const ACCOLADES: Accolade[] = [
  {
    type: 'CERTIFICATION',
    title: ['AWS Certified', 'Cloud Practitioner'],
    note: 'CLF-C02 · Valid 2026–2029',
    icon: 'AWS',
    iconKind: 'mono',
    accent: 'var(--orange)',
    ticker: 'AWS Cloud Practitioner',
    link: { href: 'https://drive.google.com/', label: 'View certificate', platform: '' }, // TODO: your certificate link
  },
  {
    type: 'Internship Recognition',
    title: ['Star Performer', ''],
    note: 'Oasis Infobyte · Oct-Nov 2026',
    icon: 'J',
    iconKind: 'serif',
    accent: 'var(--teal)',
    ticker: 'NPTEL · Programming in Java',
    link: { href: 'https://lnkd.in/p/gv8e83ah', label: 'View on LinkedIn', platform: '' }, // TODO: your certificate link
  },
  {
    type: 'HACKATHON',
    title: ['CaseQuest 2024', 'Semifinalist'],
    note: 'Organized by Grant Thornton Bharat',
    icon: '★',
    iconKind: 'glyph',
    accent: 'var(--yellow)',
    ticker: 'CaseQuest 2024 Semifinalist',
    link: {
      href: 'https://www.linkedin.com/search/results/content/?keywords=CaseQuest%202024%20Grant%20Thornton%20Bharat',
      label: 'View Certificate',
      platform: '',
    },
  },
  {
    type: 'PRACTICE, ON REPEAT',
    title: ['100+ LeetCode', 'problems solved'],
    note: 'Data Structures & Algorithms · Java',
    icon: '100+',
    iconKind: 'mono',
    count: { to: 100, suffix: '+' },
    accent: '#5f8f86',
    ticker: '100+ LeetCode problems',
    link: { href: 'https://leetcode.com/u/ihatebugs27', label: 'Open LeetCode profile', platform: '' }, // TODO: https://leetcode.com/u/<your-username>/
  },
]

// the strip is repeated so it is always wider than the screen
const TICKER = [...ACCOLADES, ...ACCOLADES, ...ACCOLADES]

const pad = (value: number) => String(value).padStart(2, '0')
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useCountUp(target: number, run: boolean, duration = 1500) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return
    if (prefersReducedMotion()) {
      setValue(target)
      return
    }
    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, run, duration])
  return value
}

// PixelCard paints on a <canvas>, which cannot understand `var(--orange)`.
// This turns a CSS variable into its real colour (hex / rgb) once the page is mounted.
function useResolvedColor(value: string) {
  const [color, setColor] = useState(() => (value.startsWith('var(') ? '#9a9a8f' : value))
  useEffect(() => {
    const match = value.match(/^var\((--[^,)]+)/)
    if (!match) {
      setColor(value)
      return
    }
    const resolved = getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim()
    if (resolved) setColor(resolved)
  }, [value])
  return color
}

function AccoladeCard({ item, index, visible }: { item: Accolade; index: number; visible: boolean }) {
  const counted = useCountUp(item.count?.to ?? 0, visible && Boolean(item.count))
  const icon = item.count ? `${counted}${item.count.suffix}` : item.icon
  const pixelColor = useResolvedColor(item.accent)

  const linkLabel = item.link.platform
    ? `${item.link.label} on ${item.link.platform} (opens in a new tab)`
    : `${item.link.label} (opens in a new tab)`

  return (
    <PixelCard
      className="cert-pixel-shell"
      colors={[pixelColor]}
      glowColor={pixelColor}
      gap={6}
      speed={30}
      pixelSize={2.2}
      shape="square"
      origin="pointer"
      revealDuration={520}
      spotlight={0.45}
      glow={0.22}
      opacity={0.55}
      fade={0.45}
      trigger="hover"
      intro={false}
      noFocus
      theme="light"
      radius={22}
      style={{ '--accent': item.accent, '--i': index } as CSSProperties}
    >
      <article className="cert-card" style={{ '--accent': item.accent, '--i': index } as CSSProperties}>
        <span className="cert-card-aurora" aria-hidden="true" />
        <span className="cert-card-glow" aria-hidden="true" />

        <div className="cert-card-top">
          <p className="cert-card-type">{item.type}</p>
          <span className="cert-card-number">{pad(index + 1)}</span>
        </div>

        <div className="cert-card-medal" aria-hidden={item.count ? undefined : true}>
          <span className={`cert-card-icon is-${item.iconKind}`}>{icon}</span>
        </div>

        <div className="cert-card-body">
          <h3>{item.title[0]}<br />{item.title[1]}</h3>
          <p className="cert-card-note">{item.note}</p>
        </div>

        <a
          className="cert-card-link"
          href={item.link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={linkLabel}
        >
          <span className="cert-card-link-text">
            <strong>{item.link.label}</strong>
            {item.link.platform && <small>{item.link.platform}</small>}
          </span>
          <span className="cert-card-link-arrow" aria-hidden="true">↗</span>
        </a>
      </article>
    </PixelCard>
  )
}

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(0)

  // Reveal the cards (and start the counter) when the section scrolls into view
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Phone carousel: which card is showing
  const syncActive = () => {
    const track = trackRef.current
    if (!track || track.children.length < 2) return
    const first = track.children[0] as HTMLElement
    const second = track.children[1] as HTMLElement
    const step = second.offsetLeft - first.offsetLeft
    if (step > 0) setActive(Math.min(ACCOLADES.length - 1, Math.max(0, Math.round(track.scrollLeft / step))))
  }

  const goTo = (index: number) => {
    const track = trackRef.current
    const card = track?.children[index] as HTMLElement | undefined
    if (!track || !card) return
    const first = track.children[0] as HTMLElement
    track.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className={`certifications paper${visible ? ' is-in' : ''}`}
      aria-labelledby="certifications-title"
    >
      <div className="certifications-ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-group" key={group}>
              {TICKER.map((item, index) => (
                <span className="ticker-item" key={index}><b>✳</b>{item.ticker}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="certification-grid" ref={trackRef} onScroll={syncActive}>
        {ACCOLADES.map((item, index) => (
          <AccoladeCard item={item} index={index} visible={visible} key={item.type} />
        ))}
      </div>

      <div className="certifications-dots" role="group" aria-label="Choose a certificate">
        {ACCOLADES.map((item, index) => (
          <button
            key={item.type}
            type="button"
            className={`cert-dot${index === active ? ' is-active' : ''}`}
            style={{ '--accent': item.accent } as CSSProperties}
            aria-label={`Show ${item.title.join(' ')}`}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => goTo(index)}
          />
        ))}
        <span className="certifications-count">{pad(active + 1)} / {pad(ACCOLADES.length)}</span>
      </div>
    </section>
  )
}