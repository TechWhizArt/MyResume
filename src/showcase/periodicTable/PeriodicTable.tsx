import { useState } from 'react'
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
// The table numbers and category counts are generated from this list.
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

export default function PeriodicTable() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Skill | null>(null)
  const visibleSkills = filter === 'All' ? SKILL_ELEMENTS : SKILL_ELEMENTS.filter((skill) => skill.category === filter)

  return (
    <section className="periodic-section" id="skills" aria-labelledby="periodic-title">
      <header className="periodic-heading">
        <p className="periodic-eyebrow">02 — SKILLS</p>
        <h2 id="periodic-title">The periodic table of <em>my stack.</em></h2>
      </header>

      <div className="periodic-filters" role="group" aria-label="Filter technologies by category">
        {filters.map((item) => {
          const count = item === 'All' ? SKILL_ELEMENTS.length : SKILL_ELEMENTS.filter((skill) => skill.category === item).length
          return (
            <button
              className={`periodic-filter${filter === item ? ' is-active' : ''}`}
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item)
                if (item !== 'All' && selected?.category !== item) setSelected(null)
              }}
            >
              {filterLabels[item]} <span>{count}</span>
            </button>
          )
        })}
      </div>

      <div className="periodic-layout">
        <div className="periodic-grid-wrap">
          <div className={`periodic-grid${filter === 'All' ? '' : ' is-filtered'}`} aria-label="Technologies">
            {visibleSkills.map((skill) => {
              const number = String(SKILL_ELEMENTS.indexOf(skill) + 1).padStart(2, '0')
              const isSelected = selected?.name === skill.name
              return (
                <button
                  className={`periodic-element${isSelected ? ' is-selected' : ''}`}
                  key={skill.name}
                  data-category={categoryKey(skill.category)}
                  type="button"
                  aria-controls="periodic-detail"
                  onMouseEnter={() => setSelected(skill)}
                  onFocus={() => setSelected(skill)}
                >
                  <span className="periodic-number">{number}</span>
                  <strong className="periodic-symbol">{skill.symbol}</strong>
                  <span className="periodic-name">{skill.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        <aside key={selected?.name ?? 'empty'} className={`periodic-detail${selected ? ' has-selection' : ''}`} data-category={selected ? categoryKey(selected.category) : undefined} id="periodic-detail" aria-live="polite">
          {selected ? (
            <>
              <div className="periodic-detail-top"><span>{String(SKILL_ELEMENTS.indexOf(selected) + 1).padStart(2, '0')} · {selected.symbol} · {filterLabels[selected.category]}</span></div>
              <div className="periodic-detail-symbol" aria-hidden="true">{selected.symbol}</div>
              <strong className="periodic-detail-title">{selected.name}</strong>
              <p className="periodic-detail-label">USED IN</p>
              <ul className="periodic-detail-uses"><li>{selected.detail}</li></ul>
            </>
          ) : (
            <div className="periodic-detail-empty">
              <span aria-hidden="true">↙</span>
              <strong>Technology in practice</strong>
              <p>Select a technology to view its applications.</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
