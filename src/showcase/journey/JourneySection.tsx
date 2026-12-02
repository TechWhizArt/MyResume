import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './JourneySection.css'

type Milestone = {
  period: string
  year: string
  kind: 'EDUCATION' | 'EXPERIENCE'
  title: string
  place: string
  chapter?: string
  points?: string[]
}

const milestones: Milestone[] = [
  { chapter: 'CHAPTER 01 · FOUNDATIONS', period: '2020 — 2021', year: '2020', kind: 'EDUCATION', title: 'Class 10', place: 'Everest Public School (96%)' },
  { period: '2022 — 2023', year: '2022', kind: 'EDUCATION', title: 'Class 12 · Science (PCM)', place: 'L.T.R. Public School (84%)' },
  { chapter: 'CHAPTER 02 · UNIVERSITY', period: '2023 — 2027', year: '2023', kind: 'EDUCATION', title: 'B.Tech · Computer Science (AI & ML)', place: 'Meerut Institute of Engineering and Technology, Meerut, Uttar Pradesh (76.4%)' },
  { chapter: 'CHAPTER 03 · INDUSTRY', period: 'SEP 2025 — JAN 2026', year: '2025', kind: 'EXPERIENCE', title: 'Technical Head', place: 'Echoes · MIET Meerut', points: ['Led a team of six volunteers and coordinated technical activities.', 'Co-organized a 30-hour hackathon for 200+ participants.', 'Developed the club website, which reached 100+ users.'] },
  { period: 'OCT — NOV 2026', year: '2026', kind: 'EXPERIENCE', title: 'Java Development Intern', place: 'Oasis Infobyte · Remote', points: ['Developed three Java projects: two using Core Java and OOP, and one using Spring Boot.', 'Recognized as a Star Performer and awarded a Letter of Recommendation.'] },
]

const TICKER = ['LEARNING', 'LEADING', 'BUILDING', 'SHIPPING', 'CURIOUS', 'ALWAYS']

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export default function JourneySection() {
  const listRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number | null>(null)
  const [progress, setProgress] = useState(0)

  // Rail progress + traveller position
  useLayoutEffect(() => {
    const updateProgress = () => {
      frameRef.current = null
      const list = listRef.current
      if (!list) return
      const rect = list.getBoundingClientRect()
      const centerLine = window.innerHeight * 0.5
      const nextProgress = clamp((centerLine - rect.top) / Math.max(rect.height, 1), 0, 1)
      setProgress((current) => Math.abs(current - nextProgress) < 0.001 ? current : nextProgress)
    }

    const scheduleUpdate = () => {
      if (frameRef.current === null) frameRef.current = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  // Reveal each stop once it scrolls into view (this also lights its dot)
  useEffect(() => {
    const nodes = listRef.current?.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!nodes || nodes.length === 0) return
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="journey-section paper" id="journey" aria-labelledby="journey-title">
      <header className="journey-heading">
        <div>
          <p className="eyebrow">LEARNING · LEADING · BUILDING</p>
          <h2 id="journey-title">WHERE I’VE<br /><span>BEEN.</span></h2>
        </div>
        <svg className="journey-badge" viewBox="0 0 140 140" aria-hidden="true">
          <defs><path id="journey-badge-path" d="M70 70 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0" /></defs>
          <text>
            <textPath href="#journey-badge-path" startOffset="0">EDUCATION · EXPERIENCE · EDUCATION · EXPERIENCE ·</textPath>
          </text>
          <circle cx="70" cy="70" r="26" />
          <path d="M60 62 L80 78 M80 62 V78 H64" />
        </svg>
      </header>

      <div className="journey-ticker" aria-hidden="true">
        <div className="journey-ticker-track">
          {[0, 1].map((copy) => (
            <span key={copy}>
              {TICKER.map((word) => <b key={`${copy}-${word}`}>{word}<i>✦</i></b>)}
            </span>
          ))}
        </div>
      </div>

      <div className="journey-list" ref={listRef}>
        <div className="journey-rail" aria-hidden="true">
          <span
            className="journey-rail-fill"
            style={{
              height: `${progress * 100}%`,
              backgroundColor: `color-mix(in srgb, var(--teal-dark) ${((1 - progress) * 100).toFixed(2)}%, var(--orange))`,
            }}
          />
        </div>
        <div className="journey-entries">
          {milestones.map((item, index) => (
            <div key={`${item.period}-${item.title}`} className="journey-group">
              {item.chapter && (
                <div className="journey-chapter" data-reveal>
                  <span>{item.chapter}</span>
                </div>
              )}
              <div className={`journey-row ${index % 2 === 0 ? 'is-right' : 'is-left'}`} data-reveal>
                <span className={`journey-dot${item.kind === 'EXPERIENCE' ? ' is-experience' : ''}`} aria-hidden="true" />
                <article className={`journey-card${item.kind === 'EDUCATION' ? ' is-education' : ' is-experience'}`}>
                  <span className="journey-year" aria-hidden="true">{item.year}</span>
                  <div className="journey-card-label">{String(index + 1).padStart(2, '0')} · {item.kind}</div>
                  <h3>{item.title}</h3>
                  <p className="journey-place">{item.place}</p>
                  <p className="journey-period">{item.period}</p>
                  {item.points && <ul className="journey-points">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                  {item.kind === 'EXPERIENCE' && <span className="journey-barcode" aria-hidden="true" />}
                </article>
              </div>
            </div>
          ))}

          <div className={`journey-row journey-row-next ${milestones.length % 2 === 0 ? 'is-right' : 'is-left'}`} data-reveal>
            <span className="journey-dot is-next" aria-hidden="true" />
            <a className="journey-card journey-card-next" href="#contact">
              <div className="journey-card-label">{String(milestones.length + 1).padStart(2, '0')} · THE NEXT CHAPTER</div>
              <h3>Your team?<span className="journey-cursor" aria-hidden="true" /></h3>
              <p className="journey-place">There’s room for the next good thing.</p>
              <span className="journey-next-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
