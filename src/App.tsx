import './App.css'
import type { FormEvent } from 'react'

const contactEmail = 'niharika.mailme123@gmail.com'
const skills = ['Java', 'Spring Boot', 'JavaScript', 'React', 'SQL', 'REST APIs', 'Git']

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const form = new FormData(event.currentTarget)
  const name = String(form.get('name') ?? '').trim()
  const source = String(form.get('source') ?? '').trim()
  const message = String(form.get('message') ?? '').trim()
  const subject = encodeURIComponent(`Portfolio message from ${name}`)
  const body = encodeURIComponent(`Name: ${name}\nHow you found me: ${source || 'Not specified'}\n\n${message}`)
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
}

const education = [
  {
    place: 'MIET MEERUT',
    years: '2023 — 2027',
    course: 'B.Tech, Computer Science & Engineering',
    detail: 'Artificial Intelligence and Machine Learning',
    location: 'Meerut, Uttar Pradesh',
  },
  {
    place: 'L.T.R. PUBLIC SCHOOL',
    years: '2022 — 2023',
    course: '12th · Science',
    detail: '84%',
    location: 'Kurali, Meerut',
  },
  {
    place: 'EVEREST PUBLIC SCHOOL',
    years: '2020 — 2021',
    course: '10th Standard',
    detail: '96%',
    location: 'Sahibabad, Ghaziabad',
  },
]

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 2 38 24 60 16 44 32 62 46 39 41 32 63 25 41 2 48 20 32 3 17 26 24Z" fill="currentColor" />
    </svg>
  )
}

function ProfileIllustration() {
  return (
    <svg className="profile-art" viewBox="0 0 520 520" role="img" aria-label="Abstract illustrated portrait with a yellow sun and teal shapes">
      <circle cx="337" cy="170" r="125" fill="#e9bc29" />
      <path d="M0 416 109 267l74 77 92-148 116 144 57-57 72 133v104H0Z" fill="#0c777d" />
      <path d="M95 520c7-116 41-186 101-210l57-18 73 20c66 23 96 91 102 208Z" fill="#df7a45" />
      <path d="M170 327c20-38 44-56 83-56 39 0 64 19 83 56l-39 48h-89Z" fill="#f2c5a1" />
      <path d="M175 282c-25-36-7-100 15-130 29-40 91-53 134-22 36 26 48 80 34 125-7-19-18-32-34-43-31 22-80 32-130 24-3 18-9 34-19 46Z" fill="#302522" />
      <path d="M180 205c-18-19-36-12-37 10-1 21 13 39 31 39m174-49c18-19 36-12 37 10 1 21-13 39-31 39" fill="#e9a883" />
      <path d="M194 227c14-14 29-15 44-5m53 0c15-10 30-9 44 5" fill="none" stroke="#302522" strokeWidth="8" strokeLinecap="round" />
      <path d="M253 251c11 8 24 8 36 0" fill="none" stroke="#9c4d3c" strokeWidth="6" strokeLinecap="round" />
      <path d="m218 343 40 47 42-47 37 21-34 50h-90l-31-51Z" fill="#f5eab0" />
      <path d="M257 390v130" stroke="#187b80" strokeWidth="8" />
      <rect x="253" y="391" width="8" height="8" rx="4" fill="#e9bc29" />
      <path d="M156 473h216" stroke="#f6efc8" strokeWidth="3" opacity=".75" />
      <rect x="345" y="409" width="119" height="111" rx="8" fill="#f7f2d9" stroke="#1e3938" strokeWidth="6" />
      <path d="M365 438h79m-79 17h79m-79 17h58" stroke="#9caa9a" strokeWidth="4" />
    </svg>
  )
}

function App() {
  return (
    <div className="portfolio">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Niharika, home">N<span>.</span></a>
        <span className="topbar-note">DEVELOPER IN THE MAKING · MEERUT, INDIA</span>
        <nav aria-label="Main navigation">
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#education">EDUCATION</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      <main id="home">
        <section id="about" className="intro-panel first-page" aria-labelledby="intro-title">
          <div className="intro-copy">
            <p className="eyebrow light">A LITTLE INTRODUCTION</p>
            <h2 id="intro-title">HELLO,<br />I’M <span>NIHARIKA</span><i>.</i></h2>
            <div className="intro-bottom">
              <span className="scribble" aria-hidden="true">✳</span>
              <p>A computer science student who loves turning tricky problems into useful, human-friendly software. Currently learning, building, and asking “what if?”</p>
            </div>
          </div>
          <div className="portrait-frame"><ProfileIllustration /><span className="portrait-caption">CURIOUS BY DEFAULT ↗</span></div>
          <span className="intro-sun" aria-hidden="true" />
        </section>

        <section id="education" className="education paper" aria-labelledby="education-title">
          <div className="section-heading">
            <p className="eyebrow">THE LEARNING YEARS</p>
            <span className="heading-aside">A foundation for<br />what comes next ↘</span>
          </div>
          <h2 id="education-title">EDUCATION<span>.</span></h2>
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.place}>
                <p className="education-location">{item.location}</p>
                <h3>{item.place}</h3>
                <p className="education-course">{item.course}</p>
                <p className="education-detail">{item.detail}</p>
                <span className="education-years">{item.years}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="work-section" aria-labelledby="work-title">
          <div className="work-heading">
            <div><p className="eyebrow light">SOME THINGS I’VE BEEN MAKING</p><h2 id="work-title">SELECTED<br />WORK<span>.</span></h2></div>
            <Sparkle className="work-sparkle" />
          </div>
          <div className="project-grid">
            <article className="project-card project-shop">
              <div className="project-visual shop-visual"><span className="shop-orbit orbit-a" /><span className="shop-orbit orbit-b" /><span className="shop-cube">S</span><span className="visual-label">01 — IN DEVELOPMENT</span></div>
              <div className="project-meta"><div><p className="eyebrow">MICROSERVICES · E-COMMERCE</p><h3>ShopSphere</h3></div><span className="project-arrow">↗</span></div>
              <p className="project-description">A full-stack shopping platform with secure user and order management.</p>
              <ul className="tag-list"><li>Spring Boot</li><li>Microservices</li><li>React</li><li>MySQL</li></ul>
            </article>
            <article className="project-card project-vault">
              <div className="project-visual vault-visual"><div className="vault-window"><div className="vault-top"><i /><i /><i /></div><div className="vault-files"><b>PDF</b><b>IMG</b><b>DOC</b></div><div className="vault-meter"><span /></div><small>28 GB · YOUR SPACE</small></div><span className="visual-label">02 — CLOUD STORAGE</span></div>
              <div className="project-meta"><div><p className="eyebrow">WEB APP · CLOUD</p><h3>CloudVault</h3></div><span className="project-arrow">↗</span></div>
              <p className="project-description">A cloud file storage app with authentication, file management, and 28 GB of storage.</p>
              <ul className="tag-list"><li>React</li><li>Firebase</li><li>Cloudinary</li></ul>
            </article>
          </div>
          <div className="skills-note" role="region" aria-label="Technologies in my toolkit">
            <div className="skills-strip-heading"><span>IN MY TOOLKIT</span><span>THE THINGS I BUILD WITH ↘</span></div>
            <div className="skills-marquee">
              <div className="skills-track">
                {[0, 1].map((copy) => (
                  <ul className="skills-list" aria-hidden={copy === 1} key={copy}>
                    {skills.map((skill, index) => <li key={skill}><span className="skill-index">0{index + 1}</span>{skill}<span className="skill-spark" aria-hidden="true">✳</span></li>)}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="experience paper" aria-labelledby="experience-title">
          <div className="experience-title"><p className="eyebrow">WORK EXPERIENCE</p><h2 id="experience-title">WHERE I’VE<br /><span>CONTRIBUTED.</span></h2></div>
          <div className="experience-list">
            <article className="experience-item"><div className="experience-item-top"><span className="experience-date">OCT — NOV 2026</span><span className="experience-mark">01</span></div><div className="experience-copy"><h3>Java Development Intern</h3><p className="experience-org">Oasis Infobyte <span>· Remote</span></p><p className="experience-description">Built three Java projects across Core Java, OOP, and Spring Boot. Recognized as a Star Performer.</p></div></article>
            <article className="experience-item"><div className="experience-item-top"><span className="experience-date">SEP 2025 — JAN 2026</span><span className="experience-mark">02</span></div><div className="experience-copy"><h3>Technical Head</h3><p className="experience-org">Echoes <span>· MIET Meerut</span></p><p className="experience-description">Led six volunteers, co-organized a 30-hour hackathon for 200+ participants, and grew the club website to 100+ users.</p></div></article>
          </div>
        </section>

        <section className="certifications paper" aria-labelledby="certifications-title">
          <div className="certifications-heading">
            <div><p className="eyebrow">MILESTONES & MOMENTUM</p><h2 id="certifications-title">PROFESSIONAL<br /><span>ACCOLADES.</span></h2></div>
            <span className="certifications-mark" aria-hidden="true">✳</span>
          </div>
          <div className="certification-grid">
            <article className="cert-card cert-card-primary"><span className="cert-card-icon">AWS</span><div><p className="cert-card-type">CERTIFICATION</p><h3>AWS Certified<br />Cloud Practitioner</h3><p className="cert-card-note">CLF-C02 · Valid 2026–2029</p></div><span className="cert-card-number">01</span></article>
            <article className="cert-card"><span className="cert-card-icon java-icon">J</span><div><p className="cert-card-type">COURSE CERTIFICATE</p><h3>Programming<br />in Java</h3><p className="cert-card-note">NPTEL · June–November 2023</p></div><span className="cert-card-number">02</span></article>
            <article className="cert-card"><span className="cert-card-icon award-icon">★</span><div><p className="cert-card-type">COMPETITION</p><h3>CaseQuest 2024<br />Semifinalist</h3><p className="cert-card-note">Organized by Grant Thornton Bharat</p></div><span className="cert-card-number">03</span></article>
            <article className="cert-card cert-card-stat"><span className="cert-card-icon">100<span>+</span></span><div><p className="cert-card-type">PRACTICE, ON REPEAT</p><h3>LeetCode<br />problems solved</h3><p className="cert-card-note">Data Structures & Algorithms · Java</p></div><span className="cert-card-number">04</span></article>
          </div>
        </section>

        <footer id="contact" className="contact-panel" aria-labelledby="contact-title">
          <div className="contact-layout">
            <div className="contact-intro">
              <p className="eyebrow light">HAVE A GOOD ONE IN MIND?</p>
              <h2 id="contact-title">LET’S<br /><span>CONNECT.</span></h2>
              <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail} <span>↗</span></a>
              <div className="social-block">
                <p className="social-heading">FIND ME AROUND THE WEB <span>↘</span></p>
                <div className="social-links" aria-label="Social profiles">
                  <a className="social-github" href="https://github.com/TechWhizArt" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                  <a className="social-linkedin" href="https://linkedin.com/in/niharika-nika" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                  <a className="social-leetcode" href="https://leetcode.com/u/ihatebugs27" target="_blank" rel="noreferrer">LeetCode <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>NEW MESSAGE</span><span className="form-window-index">01 / SAY HELLO</span></div>
              <div className="form-fields">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input id="contact-name" name="name" type="text" placeholder="What should I call you?" autoComplete="name" required />
                <label htmlFor="contact-source">HOW DID YOU HEAR ABOUT ME?</label>
                <input id="contact-source" name="source" type="text" placeholder="A friend, LinkedIn, a project…" />
                <label htmlFor="contact-message">YOUR MESSAGE</label>
                <textarea id="contact-message" name="message" placeholder="Tell me a little about what you have in mind…" rows={4} required />
                <button className="contact-send" type="submit">SEND MESSAGE <span aria-hidden="true">↗</span></button>
                <p className="form-note">Your email app will open with your message ready to send.</p>
              </div>
            </form>
          </div>
          <div className="contact-bottom"><span>BUILDING THINGS · MEERUT, INDIA</span><span>© {new Date().getFullYear()} NIHARIKA</span></div>
          <Sparkle className="contact-star" />
        </footer>
      </main>
    </div>
  )
}

export default App
