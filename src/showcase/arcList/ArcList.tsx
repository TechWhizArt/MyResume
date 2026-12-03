import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ProjectShowcaseItem } from '../../data/work'

import './ArcList.css'

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')

const VISIBLE_RANGE = 4

// Desktop: vertical arc on the right
const STEP = 0.20
const RADIUS = 500
const ANCHOR_X = 150
const CENTER_Y = 250

// Mobile: horizontal arc under the card (circle centre sits below the section)
const MOBILE_QUERY = '(max-width: 760px)'
const M_STEP = 0.20
const M_RADIUS = 520
const M_TOP = 40            // y of the active item (top of the arc)

// Edge blur: items blur and fade as they leave the visible area
const EDGE_ZONE_MAX = 110   // px from the edge where blur/fade begins
const MAX_BLUR = 8          // px of blur at the very edge

const WHEEL_PER_ITEM = 100  // wheel pixels needed to move one topic (lower = faster)
const TOUCH_PER_ITEM = 78   // finger pixels per topic (desktop-size touch screens)
const TOUCH_PER_ITEM_MOBILE = 100
const SNAP_DELAY = 120      // ms of stillness before the magnet pulls
const EASE = 0.15           // glide smoothness (lower = softer)

export default function ArcList({ items }: { items: ProjectShowcaseItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [horizontal, setHorizontal] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const arcRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const position = useRef(0)      // where the arc currently is (fractional)
  const target = useRef(0)        // where the arc is heading (fractional)
  const lastActive = useRef(0)
  const frame = useRef<number | null>(null)
  const snapTimer = useRef<number | null>(null)
  const touchStart = useRef<number | null>(null)
  const touchStartPos = useRef(0)
  const horizontalRef = useRef(false)
  const size = useRef({ w: 0, h: 0 })

  const maxIndex = items.length - 1
  const clamp = (value: number) => Math.max(0, Math.min(maxIndex, value))

  const applyArc = (pos: number) => {
    const { w, h } = size.current
    const horiz = horizontalRef.current
    itemRefs.current.forEach((node, index) => {
      if (!node) return
      const offset = index - pos
      const distance = Math.abs(offset)

      let x: number
      let y: number
      let theta: number
      if (horiz) {
        theta = offset * M_STEP
        x = w / 2 + M_RADIUS * Math.sin(theta)
        y = M_TOP + M_RADIUS * (1 - Math.cos(theta))
      } else {
        theta = offset * STEP
    x = ANCHOR_X - RADIUS * (1 - Math.cos(theta))
        y = CENTER_Y + RADIUS * Math.sin(theta)
      }

      // Distance from the item's centre to the nearest edge along the scroll axis
      const axis = horiz ? x : y
      const length = horiz ? w : h
      const zone = Math.max(1, Math.min(EDGE_ZONE_MAX, length * 0.24))
      const edge = length > 0 ? Math.min(axis, length - axis) : zone
      const t = Math.min(1, Math.max(0, edge / zone))
      const eased = t * t * (3 - 2 * t) // smoothstep: 0 at the edge, 1 inside

      const fade = Math.min(1, Math.max(0, VISIBLE_RANGE + 1 - distance))
      node.hidden = distance > VISIBLE_RANGE + 1
      node.style.pointerEvents = eased < 0.25 ? 'none' : ''
      node.style.setProperty('--arc-x', `${x}px`)
      node.style.setProperty('--arc-y', `${y}px`)
      node.style.setProperty('--arc-angle', `${(theta * 180) / Math.PI}deg`)
      node.style.setProperty('--arc-blur', `${(1 - eased) * MAX_BLUR}px`)
      node.style.setProperty(
        '--arc-opacity',
        String(Math.max(0.12, 1 - distance * 0.17) * fade * eased),
      )
    })
  }

  const tick = () => {
    const diff = target.current - position.current
    if (Math.abs(diff) < 0.001) {
      position.current = target.current
      frame.current = null
    } else {
      position.current += diff * EASE
      frame.current = requestAnimationFrame(tick)
    }
    applyArc(position.current)
    const nearest = Math.round(position.current)
    if (nearest !== lastActive.current) {
      lastActive.current = nearest
      setActiveIndex(nearest)
    }
  }

  const ensureLoop = () => {
    if (frame.current === null) frame.current = requestAnimationFrame(tick)
  }

  // Magnet: after the user stops, pull to the closest topic
  const scheduleSnap = () => {
    if (snapTimer.current !== null) window.clearTimeout(snapTimer.current)
    snapTimer.current = window.setTimeout(() => {
      target.current = clamp(Math.round(target.current))
      ensureLoop()
    }, SNAP_DELAY)
  }

  const goTo = (index: number) => {
    if (snapTimer.current !== null) window.clearTimeout(snapTimer.current)
    target.current = clamp(index)
    ensureLoop()
  }

  // Measure the arc box and switch between desktop (vertical) and mobile (horizontal)
  useLayoutEffect(() => {
    const node = arcRef.current
    if (!node) return
    const media = window.matchMedia(MOBILE_QUERY)
    const measure = () => {
      horizontalRef.current = media.matches
      size.current = { w: node.clientWidth, h: node.clientHeight }
      setHorizontal(media.matches)
      applyArc(position.current)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    media.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', measure)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length])

  // Block page scroll while the pointer is over the arc
  useEffect(() => {
    const node = arcRef.current
    if (!node) return
    const stopPageScroll = (event: WheelEvent) => event.preventDefault()
    node.addEventListener('wheel', stopPageScroll, { passive: false })
    return () => node.removeEventListener('wheel', stopPageScroll)
  }, [])

  // Pre-decode every preview image once
  useEffect(() => {
    items.forEach((item) => {
      const img = new Image()
      img.src = item.image
      img.decode?.().catch(() => {})
    })
  }, [items])

  // Cleanup
  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    if (snapTimer.current !== null) window.clearTimeout(snapTimer.current)
  }, [])

  const project = items[activeIndex]
  if (!project) return null

  useLayoutEffect(() => {
    const heading = titleRef.current
    const container = heading?.parentElement
    if (!heading || !container) return

    const fitHeading = () => {
      heading.style.fontSize = ''
      const style = window.getComputedStyle(heading)
      const baseSize = Number.parseFloat(style.fontSize)
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      if (!context || !baseSize) return
      context.font = style.font
      const letterSpacing = Number.parseFloat(style.letterSpacing) || 0
      const textWidth = context.measureText(heading.textContent ?? '').width + letterSpacing * (heading.textContent?.length ?? 0)
      const availableWidth = container.clientWidth
      if (textWidth > availableWidth) {
        heading.style.fontSize = `${Math.max(24, baseSize * (availableWidth / textWidth))}px`
      }
    }

    fitHeading()
    const observer = new ResizeObserver(fitHeading)
    observer.observe(container)
    document.fonts?.ready.then(fitHeading)
    return () => observer.disconnect()
  }, [project.title])

  const pointOf = (touch: { clientX: number; clientY: number }) =>
    horizontalRef.current ? touch.clientX : touch.clientY

  const endTouch = () => {
    touchStart.current = null
    goTo(Math.round(target.current))
  }

  return (
    <div className="arc-projects" aria-label="Selected projects">
      <nav
        ref={arcRef}
        className="arc-list-card"
        aria-label="Choose a project. Scroll or use the arrow keys to browse."
        // Mobile: let the page scroll vertically, the arc takes horizontal swipes
        style={{ touchAction: horizontal ? 'pan-y' : 'none' }}
        onTouchStart={(event) => {
          const touch = event.touches[0]
          touchStart.current = touch ? pointOf(touch) : null
          touchStartPos.current = target.current
          if (snapTimer.current !== null) window.clearTimeout(snapTimer.current)
        }}
        onTouchMove={(event) => {
          const touch = event.touches[0]
          if (touchStart.current === null || !touch) return
          const perItem = horizontalRef.current ? TOUCH_PER_ITEM_MOBILE : TOUCH_PER_ITEM
          target.current = clamp(touchStartPos.current + (touchStart.current - pointOf(touch)) / perItem)
          ensureLoop()
        }}
        onTouchEnd={endTouch}
        onTouchCancel={endTouch}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { event.preventDefault(); goTo(Math.round(target.current) + 1) }
          if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { event.preventDefault(); goTo(Math.round(target.current) - 1) }
        }}
        onWheel={(event) => {
          event.preventDefault()
          const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 340 : 1
          const delta =
            horizontalRef.current && Math.abs(event.deltaX) > Math.abs(event.deltaY)
              ? event.deltaX
              : event.deltaY
          target.current = clamp(target.current + (delta * scale) / WHEEL_PER_ITEM)
          ensureLoop()
          scheduleSnap()
        }}
      >
        {items.map((item, index) => {
          const isVisible = Math.abs(index - activeIndex) <= VISIBLE_RANGE
          return (
            <button
              ref={(node) => { itemRefs.current[index] = node }}
              className={`arc-project-link${index === activeIndex ? ' is-active' : ''}`}
              type="button"
              key={item.title}
              style={{ transition: 'none' }}
              tabIndex={isVisible ? 0 : -1}
              aria-hidden={!isVisible}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goTo(index)}
            >
              <span className="arc-project-number">{formatIndex(index)}</span>
              <span className="arc-project-title">{item.title}</span>
            </button>
          )
        })}
      </nav>

      <article className="arc-project-preview" aria-live="polite">
        <div className="arc-project-image">
          <img src={project.image} alt={project.imageAlt} decoding="async" />
        </div>
        <div className="arc-project-copy" key={project.title}>
          <p className="arc-project-category">{project.category}</p>
          <p className="arc-project-count">PROJECT {formatIndex(activeIndex)} <span>/ {formatIndex(items.length - 1)}</span></p>
          <h3 ref={titleRef}>{project.title}</h3>
          <p className="arc-project-subtitle">{project.subtitle}</p>
          <p className="arc-project-description">{project.description}</p>
          <ul className="arc-project-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <ul className="arc-project-tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          <div className="arc-project-links" aria-label={`${project.title} links`}>
            {project.repositoryUrl && <a className="arc-project-repository" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.16 1.77 1.16 2.99 0 4.3-2.61 5.23-5.1 5.51.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
              <span>Repository</span><span className="arc-project-repository-arrow" aria-hidden="true">↗</span>
            </a>}
            {project.demoUrl && <a className="arc-project-repository" href={project.demoUrl} target="_blank" rel="noopener noreferrer"><span>Video demo</span><span className="arc-project-repository-arrow" aria-hidden="true">↗</span></a>}
            {project.liveUrl && <a className="arc-project-repository" href={project.liveUrl} target="_blank" rel="noopener noreferrer"><span>Live website</span><span className="arc-project-repository-arrow" aria-hidden="true">↗</span></a>}
          </div>
        </div>
        <div className="arc-project-controls">
          <button type="button" aria-label="Previous project" disabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)}>←</button>
          <button type="button" aria-label="Next project" disabled={activeIndex === items.length - 1} onClick={() => goTo(activeIndex + 1)}>→</button>
        </div>
      </article>
    </div>
  )
}
