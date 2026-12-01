import { useRef, useState } from 'react'
import './ProjectScroller.css'

export type ProjectShowcaseItem = {
  title: string
  category: string
  subtitle: string
  description: string
  features: string[]
  image: string
  imageAlt: string
  tags: string[]
}

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')

export default function ProjectScroller({ items }: { items: ProjectShowcaseItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const lastWheelTurn = useRef(0)
  const project = items[activeIndex]

  if (!project) return null

  return (
    <div className="project-scroller" aria-label="Browse selected projects">
      <article className="project-showcase-card" key={project.title} aria-live="polite">
        <div className="project-showcase-image">
          <img src={project.image} alt={project.imageAlt} />
        </div>
        <div className="project-showcase-copy">
          <p className="project-showcase-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="project-showcase-subtitle">{project.subtitle}</p>
          <p className="project-showcase-description">{project.description}</p>
          <ul className="project-showcase-features">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
        <ul className="project-showcase-tags" aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </article>

      <div
        className="project-scroller-control"
        onWheel={(event) => {
          event.preventDefault()
          event.stopPropagation()
          if (Math.abs(event.deltaY) < 18 || Date.now() - lastWheelTurn.current < 220) return
          lastWheelTurn.current = Date.now()
          setActiveIndex((current) => Math.max(0, Math.min(items.length - 1, current + Math.sign(event.deltaY))))
        }}
      >
        <span className="project-scroller-label" aria-hidden="true">SCROLL</span>
        <span className="project-scroller-index" aria-hidden="true">{formatIndex(activeIndex)}</span>
        <input
          type="range"
          min="0"
          max={Math.max(items.length - 1, 0)}
          step="1"
          value={activeIndex}
          aria-label="Scroll through selected projects"
          aria-valuetext={`${project.title}, project ${formatIndex(activeIndex)} of ${formatIndex(items.length - 1)}`}
          onChange={(event) => setActiveIndex(Number(event.currentTarget.value))}
        />
        <span className="project-scroller-index" aria-hidden="true">{formatIndex(items.length - 1)}</span>
      </div>
    </div>
  )
}
