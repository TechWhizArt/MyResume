import { useState } from 'react'
import type { CSSProperties } from 'react'
import './PeriodicTable.css'

type Category = 'Language' | 'Framework' | 'Database' | 'Tool & Cloud' | 'Foundation'
type Filter = 'All' | Category

type Skill = {
  symbol: string
  name: string
  category: Category
  detail: string
}

// EDIT SKILLS HERE: add, update, reorder, or remove technologies in this list.
// Tiles are placed automatically inside their category's region of the table (see CATEGORY_CELLS).
// If a category has more skills than cells, the extras flow into extra rows underneath.
const SKILL_ELEMENTS: Skill[] = [
  { symbol: 'Ja', name: 'Java', category: 'Language', detail: 'Core Java, OOP, DSA, collections, exception handling, multithreading, and JDBC.' },
  { symbol: 'Js', name: 'JavaScript', category: 'Language', detail: 'JavaScript (ES6+) for interactive web interfaces and application behavior.' },
  { symbol: 'Ts', name: 'TypeScript', category: 'Language', detail: 'Typed React and Vite code used to build this portfolio.' },
  { symbol: 'C', name: 'C', category: 'Language', detail: 'Programming language listed in my technical skills.' },
  { symbol: 'Sq', name: 'SQL', category: 'Language', detail: 'Querying and working with relational databases.' },

  { symbol: 'Rc', name: 'React', category: 'Framework', detail: 'Component-based interfaces for projects such as ShopSphere, CloudVault, and this portfolio.' },
  { symbol: 'Sb', name: 'Spring Boot', category: 'Framework', detail: 'Java backend services and projects, including internship work.' },
  { symbol: 'SM', name: 'Spring MVC', category: 'Framework', detail: 'Web application structure in the Spring ecosystem.' },
  { symbol: 'JPA', name: 'Spring Data JPA', category: 'Framework', detail: 'Data access in the ShopSphere backend.' },
  { symbol: 'SS', name: 'Spring Security', category: 'Framework', detail: 'Application security for backend services and ShopSphere.' },

  { symbol: 'My', name: 'MySQL', category: 'Database', detail: 'Relational database used by the ShopSphere project.' },
  { symbol: 'Pg', name: 'PostgreSQL', category: 'Database', detail: 'Relational database included in my technical skills.' },
  { symbol: 'Fs', name: 'Cloud Firestore', category: 'Database', detail: 'Cloud database used by the CloudVault project.' },

  { symbol: 'Gt', name: 'Git', category: 'Tool & Cloud', detail: 'Version control for project work and collaboration.' },
  { symbol: 'Gh', name: 'GitHub', category: 'Tool & Cloud', detail: 'Hosting and sharing code for my projects.' },
  { symbol: 'Pm', name: 'Postman', category: 'Tool & Cloud', detail: 'API development and request testing.' },
  { symbol: 'Fc', name: 'Firebase Console', category: 'Tool & Cloud', detail: 'Managing Firebase services used by CloudVault.' },
  { symbol: 'AS', name: 'Android Studio', category: 'Tool & Cloud', detail: 'Development environment included in my technical skills.' },
  { symbol: 'Cy', name: 'Cloudinary', category: 'Tool & Cloud', detail: 'Cloud media storage used by CloudVault.' },
  { symbol: 'AWS', name: 'AWS', category: 'Tool & Cloud', detail: 'AWS Certified Cloud Practitioner (CLF-C02).' },
  { symbol: 'Vt', name: 'Vite', category: 'Tool & Cloud', detail: 'Build tooling used by this portfolio.' },
  { symbol: '3D', name: 'Three.js', category: 'Tool & Cloud', detail: '3D rendering for the interactive ID lanyard on this site.' },
  { symbol: 'Mo', name: 'Motion', category: 'Tool & Cloud', detail: 'Animation library used by the interactive project card stack.' },

  { symbol: 'Ht', name: 'HTML5', category: 'Foundation', detail: 'Semantic structure for web pages and interfaces.' },
  { symbol: 'Cs', name: 'CSS3', category: 'Foundation', detail: 'Styling, responsive layouts, and animation for web interfaces.' },
  { symbol: 'API', name: 'REST APIs', category: 'Foundation', detail: 'Connecting application interfaces with backend services.' },
  { symbol: 'JWT', name: 'JWT', category: 'Foundation', detail: 'Token-based authentication technology listed for ShopSphere.' },
  { symbol: 'Ms', name: 'Microservices', category: 'Foundation', detail: 'Architecture used for the ongoing ShopSphere platform.' },
  { symbol: 'DSA', name: 'Data Structures & Algorithms', category: 'Foundation', detail: 'Core computer science foundation practiced with Java on LeetCode.' },
  { symbol: 'OOP', name: 'Object-Oriented Programming', category: 'Foundation', detail: 'Core Java and project work using object-oriented concepts.' },
  { symbol: 'Cl', name: 'Java Collections', category: 'Foundation', detail: 'Collections framework included in my Java skill set.' },
  { symbol: 'Ex', name: 'Exception Handling', category: 'Foundation', detail: 'Java error handling and resilient program flow.' },
  { symbol: 'Mt', name: 'Multithreading', category: 'Foundation', detail: 'Concurrent programming concepts in Java.' },
  { symbol: 'Jd', name: 'JDBC', category: 'Foundation', detail: 'Java database connectivity included in my Java skill set.' },
  { symbol: 'ES6', name: 'ES6+', category: 'Foundation', detail: 'Modern JavaScript syntax and language features.' },
  { symbol: 'FA', name: 'Firebase Authentication', category: 'Foundation', detail: 'Authentication used by the CloudVault project.' },
]

const filters: Filter[] = ['All', 'Language', 'Framework', 'Database', 'Tool & Cloud', 'Foundation']
const filterLabels: Record<Filter, string> = {
  All: 'All',
  Language: 'Languages',
  Framework: 'Frameworks',
  Database: 'Databases',
  'Tool & Cloud': 'Tools & Cloud',
  Foundation: 'Foundations',
}

const categoryKey = (category: Category) => category.toLowerCase().replaceAll(' & ', '-and-').replaceAll(' ', '-')

/* ---------- Periodic-table layout (18 columns) ----------
   Top-left block  = Languages   (like the s-block)
   Top-right block = Foundations (like the p-block)
   Middle gap      = the detail panel
   Bottom row      = Frameworks, Databases, then Tools & Cloud            */
type Cell = { col: number; row: number }
const range = (from: number, to: number, row: number): Cell[] =>
  Array.from({ length: to - from + 1 }, (_, index) => ({ col: from + index, row }))

const CATEGORY_CELLS: Record<Category, Cell[]> = {
  Language: [{ col: 1, row: 1 }, ...range(1, 2, 2), ...range(1, 2, 3)],
  Foundation: [{ col: 18, row: 1 }, ...range(13, 18, 2), ...range(13, 18, 3)],
  Framework: range(1, 5, 4),
  Database: range(6, 8, 4),
  'Tool & Cloud': range(9, 18, 4),
}

type Entry = Cell & { skill: Skill; number: number }

const TABLE: Entry[] = (() => {
  const used: Partial<Record<Category, number>> = {}
  let overflow = 0
  const placed = SKILL_ELEMENTS.map((skill) => {
    const index = used[skill.category] ?? 0
    used[skill.category] = index + 1
    let cell: Cell | undefined = CATEGORY_CELLS[skill.category][index]
    if (!cell) {
      cell = { col: 1 + (overflow % 18), row: 5 + Math.floor(overflow / 18) }
      overflow += 1
    }
    return { skill, col: cell.col, row: cell.row }
  })
  // Atomic numbers follow reading order, like a real periodic table
  const ordered = [...placed].sort((a, b) => a.row - b.row || a.col - b.col)
  return ordered.map((entry, index) => ({ ...entry, number: index + 1 }))
})()

const ENTRY_BY_NAME = new Map(TABLE.map((entry) => [entry.skill.name, entry]))
const pad = (value: number) => String(value).padStart(2, '0')

export default function PeriodicTable() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Skill>(TABLE[0].skill)
  const selectedEntry = ENTRY_BY_NAME.get(selected.name)

  return (
    <section className="periodic-section" id="skills" aria-labelledby="periodic-title">
      <header className="periodic-heading">
        <p className="periodic-eyebrow">02 — SKILLS</p>
        <h2 id="periodic-title">The periodic table of <em>my stack.</em></h2>
      </header>

      <div className="periodic-filters" role="group" aria-label="Highlight technologies by category">
        {filters.map((item) => {
          const count = item === 'All' ? SKILL_ELEMENTS.length : SKILL_ELEMENTS.filter((skill) => skill.category === item).length
          return (
            <button
              className={`periodic-filter${filter === item ? ' is-active' : ''}`}
              key={item}
              type="button"
              data-category={item === 'All' ? undefined : categoryKey(item)}
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item)
                if (item !== 'All' && selected.category !== item) {
                  const first = TABLE.find((entry) => entry.skill.category === item)
                  if (first) setSelected(first.skill)
                }
              }}
            >
              {filterLabels[item]} <span>{count}</span>
            </button>
          )
        })}
      </div>

      <div className="periodic-layout">
        <div className={`periodic-grid${filter === 'All' ? '' : ' is-filtered'}`} aria-label="Technologies">
          {TABLE.map(({ skill, col, row, number }) => {
            const dimmed = filter !== 'All' && skill.category !== filter
            const isSelected = selected.name === skill.name
            return (
              <button
                className={`periodic-element${isSelected ? ' is-selected' : ''}${dimmed ? ' is-dim' : ''}`}
                key={skill.name}
                data-category={categoryKey(skill.category)}
                style={{ '--col': col, '--row': row } as CSSProperties}
                type="button"
                title={skill.name}
                aria-label={`${skill.name}, ${filterLabels[skill.category]}`}
                aria-controls="periodic-detail"
                aria-disabled={dimmed || undefined}
                tabIndex={dimmed ? -1 : 0}
                onMouseEnter={() => { if (!dimmed) setSelected(skill) }}
                onFocus={() => { if (!dimmed) setSelected(skill) }}
              >
                <span className="periodic-number">{pad(number)}</span>
                <strong className="periodic-symbol">{skill.symbol}</strong>
                <span className="periodic-name">{skill.name}</span>
              </button>
            )
          })}

          <aside
            key={selected.name}
            className="periodic-detail"
            data-category={categoryKey(selected.category)}
            id="periodic-detail"
            aria-live="polite"
          >
            <div className="periodic-detail-symbol" aria-hidden="true">{selected.symbol}</div>
            <div className="periodic-detail-body">
              <div className="periodic-detail-top">
                <span>
                  {pad(selectedEntry?.number ?? 0)} · {selected.symbol} · {filterLabels[selected.category]}
                  {selectedEntry && <> · PERIOD {selectedEntry.row} · GROUP {selectedEntry.col}</>}
                </span>
              </div>
              <strong className="periodic-detail-title">{selected.name}</strong>
              <p className="periodic-detail-label">USED IN</p>
              <ul className="periodic-detail-uses"><li>{selected.detail}</li></ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}