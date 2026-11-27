import './App.css'
import './mdcss.css'
import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'
import type { FormEvent } from 'react'
import photographyPage from './showcase/photography.md?raw'
import artPage from './showcase/art.md?raw'
import musicPage from './showcase/music.md?raw'
import videoPage from './showcase/video-editing.md?raw'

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
    place: 'Meerut Institute of Engineering and Technology',
    years: '2023 — 2027',
    course: 'B.Tech. · Computer Science (AI & ML)',
    detail: '76.4% through Semester 6',
    location: 'Meerut, Uttar Pradesh',
  },
  {
    place: 'L.T.R. Public School',
    years: '2022 — 2023',
    course: 'Class 12 · Science (PCM)',
    detail: '84%',
    location: 'Meerut, Uttar Pradesh',
  },
  {
    place: 'Everest Public School',
    years: '2020 — 2021',
    course: 'Class 10',
    detail: '96%',
    location: 'Ghaziabad, Uttar Pradesh',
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
      <circle cx="337" cy="170" r="125" fill="var(--yellow)" />
      <path d="M0 416 109 267l74 77 92-148 116 144 57-57 72 133v104H0Z" fill="var(--teal-dark)" />
      <path d="M95 520c7-116 41-186 101-210l57-18 73 20c66 23 96 91 102 208Z" fill="var(--orange)" />
      <path d="M170 327c20-38 44-56 83-56 39 0 64 19 83 56l-39 48h-89Z" fill="#f2c5a1" />
      <path d="M175 282c-25-36-7-100 15-130 29-40 91-53 134-22 36 26 48 80 34 125-7-19-18-32-34-43-31 22-80 32-130 24-3 18-9 34-19 46Z" fill="var(--ink)" />
      <path d="M180 205c-18-19-36-12-37 10-1 21 13 39 31 39m174-49c18-19 36-12 37 10 1 21-13 39-31 39" fill="#e9a883" />
      <path d="M194 227c14-14 29-15 44-5m53 0c15-10 30-9 44 5" fill="none" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" />
      <path d="M253 251c11 8 24 8 36 0" fill="none" stroke="#9c4d3c" strokeWidth="6" strokeLinecap="round" />
      <path d="m218 343 40 47 42-47 37 21-34 50h-90l-31-51Z" fill="var(--paper)" />
      <path d="M257 390v130" stroke="var(--teal-dark)" strokeWidth="8" />
      <rect x="253" y="391" width="8" height="8" rx="4" fill="var(--yellow)" />
      <path d="M156 473h216" stroke="var(--paper)" strokeWidth="3" opacity=".75" />
      <rect x="345" y="409" width="119" height="111" rx="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="6" />
      <path d="M365 438h79m-79 17h79m-79 17h58" stroke="var(--teal)" strokeWidth="4" />
    </svg>
  )
}

function personalityAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^public\//, '')}`
}

type MusicTrack = { title: string; src: string }

function getMusicTracks(markdown: string): MusicTrack[] {
  return markdown.split('\n').flatMap((line) => {
    const match = /^\s*[-*]\s+(.+?)\s*::\s*(public\/[^\s]+\.(?:mp3|wav|ogg|m4a))\s*$/i.exec(line)
    return match ? [{ title: match[1].trim(), src: match[2] }] : []
  })
}

function MusicPlayer({ tracks }: { tracks: MusicTrack[] }) {
  const [selectedTrack, setSelectedTrack] = useState(0)
  const [volume, setVolume] = useState(0.75)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playRequested, setPlayRequested] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const track = tracks[selectedTrack]
  if (!track) return null

  const chooseTrack = (index: number) => {
    if (index === selectedTrack && audioRef.current) {
      audioRef.current.currentTime = 0
      void audioRef.current.play()
      return
    }
    setSelectedTrack(index)
    setCurrentTime(0)
    setDuration(0)
    setPlayRequested(true)
  }
  const togglePlayback = () => {
    if (!audioRef.current) return
    if (isPlaying) audioRef.current.pause()
    else void audioRef.current.play()
  }
  const formatTime = (time: number) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`

  return (
    <section className="music-player" aria-label="Music playlist player">
      <div className="music-now-playing">
        <img src={personalityAsset('public/personality/vinyl.png')} alt="" />
        <div className="music-player-track">
          <span className="eyebrow">NOW PLAYING · {String(selectedTrack + 1).padStart(2, '0')}</span>
          <strong>{track.title}</strong>
          <span className="music-track-caption">FROM THE PERSONAL PLAYLIST</span>
        </div>
      </div>
      <audio
        ref={audioRef}
        key={track.src}
        className="music-audio"
        preload="metadata"
        src={personalityAsset(track.src)}
        onLoadedMetadata={(event) => { event.currentTarget.volume = volume; setDuration(event.currentTarget.duration || 0) }}
        onCanPlay={(event) => { if (playRequested) { void event.currentTarget.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false)); setPlayRequested(false) } }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => chooseTrack((selectedTrack + 1) % tracks.length)}
      >
        Your browser does not support audio playback.
      </audio>
      <div className="music-controls">
        <div className="music-transport">
          <button type="button" aria-label="Previous track" onClick={() => chooseTrack((selectedTrack - 1 + tracks.length) % tracks.length)}>⏮</button>
          <button className="music-play-button" type="button" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={togglePlayback}>{isPlaying ? 'Ⅱ' : '▶'}</button>
          <button type="button" aria-label="Next track" onClick={() => chooseTrack((selectedTrack + 1) % tracks.length)}>⏭</button>
        </div>
        <div className="music-seek-row">
          <span>{formatTime(currentTime)}</span>
          <input aria-label="Seek through song" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime, duration || 0)} onChange={(event) => {
            const time = Number(event.target.value)
            setCurrentTime(time)
            if (audioRef.current) audioRef.current.currentTime = time
          }} />
          <span>{formatTime(duration)}</span>
        </div>
        <label className="music-volume"><span>VOLUME</span>
          <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => {
            const nextVolume = Number(event.target.value)
            setVolume(nextVolume)
            if (audioRef.current) audioRef.current.volume = nextVolume
          }} />
          <span>{Math.round(volume * 100)}%</span>
        </label>
      </div>
      <div className="music-queue">
        <div className="music-queue-heading"><span>UP NEXT</span><span>{tracks.length} TRACKS</span></div>
        {tracks.map((item, index) => (
          <button className={`music-queue-item${index === selectedTrack ? ' is-current' : ''}`} type="button" key={item.src} onClick={() => chooseTrack(index)} aria-current={index === selectedTrack ? 'true' : undefined}>
            <span className="music-queue-index">{index === selectedTrack && isPlaying ? '♫' : String(index + 1).padStart(2, '0')}</span>
            <span className="music-queue-title">{item.title}</span>
            <span className="music-queue-action">{index === selectedTrack && isPlaying ? 'PLAYING' : 'PLAY'}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

const artCategories = ['DIY', 'Watercolor', 'Sketch (Pen/Pencil)'] as const
type Artwork = { title: string; image: string; category: (typeof artCategories)[number] }

function getArtworks(markdown: string): Artwork[] {
  let category: Artwork['category'] | null = null
  const artworks: Artwork[] = []
  markdown.split('\n').forEach((line) => {
    const heading = /^##\s+(.+)$/.exec(line.trim())
    if (heading) {
      category = artCategories.find((item) => item.toLowerCase() === heading[1].trim().toLowerCase()) ?? null
      return
    }
    const image = /^!\[([^\]]+)\]\((public\/[^)]+)\)$/.exec(line.trim())
    if (category && image) artworks.push({ title: image[1], image: image[2], category })
  })
  return artworks
}

function ArtGallery({ markdown }: { markdown: string }) {
  const [activeCategory, setActiveCategory] = useState<'All' | (typeof artCategories)[number]>('All')
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null)
  const artworks = getArtworks(markdown)
  const visibleArtworks = activeCategory === 'All' ? artworks : artworks.filter((artwork) => artwork.category === activeCategory)

  return (
    <section className="art-gallery" aria-label="Artwork gallery">
      <div className="art-filters" role="group" aria-label="Filter artwork by category">
        {(['All', ...artCategories] as const).map((category) => (
          <button className={activeCategory === category ? 'is-active' : ''} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
        ))}
      </div>
      {visibleArtworks.length ? (
        <div className="art-grid">
          {visibleArtworks.map((artwork, index) => (
            <button className={`art-card art-card-${index % 4}`} key={artwork.image} type="button" onClick={() => setSelectedArtwork(artwork)} aria-label={`View ${artwork.title}`}>
              <img src={personalityAsset(artwork.image)} alt={artwork.title} />
              <span className="art-card-caption"><strong>{artwork.title}</strong><small>{artwork.category}</small></span>
            </button>
          ))}
        </div>
      ) : <p className="art-empty-state">No pieces in this collection yet.</p>}
      {selectedArtwork && (
        <div className="artwork-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedArtwork(null) }}>
          <button className="artwork-lightbox-close" type="button" aria-label="Close artwork" onClick={() => setSelectedArtwork(null)}>×</button>
          <figure>
            <img src={personalityAsset(selectedArtwork.image)} alt={selectedArtwork.title} />
            <figcaption><strong>{selectedArtwork.title}</strong><span>{selectedArtwork.category}</span></figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}

const collageItems = [
  { id: 'photography', label: 'Photography', image: 'public/personality/11.png', className: 'collage-camera' },
  { id: 'anime', label: 'Art', image: 'public/personality/fp1.png', className: 'collage-drawing' },
  { id: 'portrait', label: 'Photography', image: 'public/personality/fp2.png', className: 'collage-portrait' },
  { id: 'friends', label: 'A day out', image: 'public/personality/fp3.png', className: 'collage-friends' },
  { id: 'selfie', label: 'Photography', image: 'public/personality/fp4.png', className: 'collage-selfie' },
  { id: 'cap', label: 'Style inspiration', image: 'public/personality/fp5.png', className: 'collage-cap' },
  { id: 'snowman', label: 'Art', image: 'public/personality/fp6.png', className: 'collage-snowman' },
  { id: 'palette', label: 'Art', image: 'public/personality/palette.png', className: 'collage-palette' },
  { id: 'music', label: 'Music playlist', image: 'public/personality/vinyl.png', className: 'collage-vinyl' },
  { id: 'video', label: 'Video editing', image: 'public/personality/movie.png', className: 'collage-movie' },
]

const showcases: Record<string, { title: string; image: string; content: string }> = {
  photography: { title: 'Photography', image: 'public/personality/11.png', content: photographyPage },
  art: { title: 'Art & illustration', image: 'public/personality/palette.png', content: artPage },
  music: { title: 'Music playlist', image: 'public/personality/vinyl.png', content: musicPage },
  video: { title: 'Video editing', image: 'public/personality/movie.png', content: videoPage },
}

function renderMarkdown(markdown: string): ReactNode[] {
  const lines = markdown.split('\n')
  const blocks: ReactNode[] = []
  let list: string[] = []
  const flushList = () => {
    if (list.length) {
      const tracks = list.map((item) => {
        const match = /^(.+?)\s*::\s*(public\/[^\s]+\.(?:mp3|wav|ogg|m4a))$/i.exec(item)
        return match ? { title: match[1].trim(), src: match[2] } : null
      })
      if (tracks.every((track): track is MusicTrack => track !== null)) {
        blocks.push(<MusicPlayer tracks={tracks} key={`playlist-${blocks.length}`} />)
      } else {
        blocks.push(<ul key={`list-${blocks.length}`}>{list.map((item) => <li key={item}>{item}</li>)}</ul>)
      }
    }
    list = []
  }

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim()
    if (!line) { flushList(); return }
    const heading = /^(#{1,3})\s+(.+)$/.exec(line)
    const image = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line)
    const youtube = /^\[([^\]]+)\]\((https?:\/\/(?:www\.)?(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]+)[^)]*)\)$/.exec(line)
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(line)
    const bullet = /^[-*]\s+(.+)$/.exec(line)
    if (heading) {
      flushList()
      const Tag = `h${heading[1].length + 1}` as 'h2' | 'h3' | 'h4'
      blocks.push(<Tag key={`heading-${index}`}>{heading[2]}</Tag>)
    } else if (image) {
      flushList()
      blocks.push(<figure className="showcase-figure" key={`image-${index}`}><img src={personalityAsset(image[2])} alt={image[1]} /><figcaption>{image[1]}</figcaption></figure>)
    } else if (youtube) {
      flushList()
      blocks.push(<div className="showcase-video" key={`video-${index}`}><iframe src={`https://www.youtube-nocookie.com/embed/${youtube[3]}`} title={youtube[1]} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /><a href={youtube[2]} target="_blank" rel="noreferrer">OPEN ON YOUTUBE ↗</a></div>)
    } else if (link) {
      flushList()
      blocks.push(<p key={`link-${index}`}><a href={link[2]} target="_blank" rel="noreferrer">{link[1]} ↗</a></p>)
    } else if (bullet) list.push(bullet[1])
    else {
      flushList()
      blocks.push(<p key={`paragraph-${index}`}>{line}</p>)
    }
  })
  flushList()
  return blocks
}

const collageDecorations = [
  { image: 'public/personality/filler_1.png', className: 'collage-swirl-red' },
  { image: 'public/personality/filler_2.png', className: 'collage-swirl-teal' },
  { image: 'public/personality/filler_3.png', className: 'collage-star-left' },
  { image: 'public/personality/filler_4.png', className: 'collage-star-top' },
  { image: 'public/personality/filler_5.png', className: 'collage-star-center' },
  { image: 'public/personality/filler_6.png', className: 'collage-flower' },
  { image: 'public/personality/filler_8.png', className: 'collage-star-coral' },
  { image: 'public/personality/text.png', className: 'collage-text' },
]

const collageHighlights = [
  'pink-dot-top-left', 'pink-slash-top-left', 'pink-slash-top-mid-a', 'pink-slash-top-mid-b',
  'pink-dot-top-mid', 'pink-dot-top-right', 'pink-slash-top-right',
  'pink-dash-right',
  'pink-slash-bottom-left', 'pink-dot-bottom-left', 'pink-slash-bottom-mid',
  'pink-dot-bottom-right', 'pink-dash-bottom-right',
]

function App() {
  const [activeHobby, setActiveHobby] = useState<string | null>(null)
  const showcaseId = activeHobby === 'palette' ? 'art' : activeHobby
  const selectedShowcase = showcaseId ? showcases[showcaseId] : undefined

  function openShowcase(id: string) {
    setActiveHobby(activeHobby === id ? null : id)
  }

  return (
    <div className="portfolio">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Niharika, home">N<span>.</span></a>
        <span className="topbar-note">DEVELOPER IN THE MAKING · MEERUT, INDIA</span>
        <nav aria-label="Main navigation">
          <a href="#about">ABOUT</a>
          <a href="#education">EDUCATION</a>
          <a href="#work">WORK</a>
          <a href="#personality">PERSONALITY</a>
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
          </div>
          <h2 id="education-title">EDUCATION<span>.</span></h2>
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.place}>
                <span className="education-years">{item.years}</span>
                <h3>{item.place}</h3>
                <p className="education-location">{item.location}</p>
                <p className="education-course">{item.course}</p>
                <p className="education-detail" title="Academic achievement">
                  {item.detail.split(/(\d+(?:\.\d+)?%)/).map((part, index) =>
                    /\d+(?:\.\d+)?%/.test(part) ? <strong className="card-index" key={index}>{part}</strong> : part,
                  )}
                </p>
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

        <section id="personality" className="personality-section" aria-label="Personality collage">
          <div className="personality-collage">
            {collageDecorations.map((decoration) => (
              <img className={`collage-decoration ${decoration.className}`} src={personalityAsset(decoration.image)} alt="" key={decoration.className} />
            ))}
            {collageHighlights.map((highlight) => <span className={`collage-highlight ${highlight}`} key={highlight} aria-hidden="true" />)}
            {collageItems.map((hobby) => {
              const canOpen = Boolean(showcases[hobby.id === 'palette' ? 'art' : hobby.id])
              const image = <img className="collage-image" src={personalityAsset(hobby.image)} alt="" draggable={false} />
              return canOpen ? (
                <button
                  className={`personality-pin ${hobby.className}${activeHobby === hobby.id ? ' is-active' : ''}`}
                  key={hobby.id}
                  type="button"
                  aria-label={`Open ${hobby.label}`}
                  aria-expanded={activeHobby === hobby.id}
                  aria-controls="showcase-popup"
                  onClick={() => openShowcase(hobby.id)}
                >{image}</button>
              ) : (
                <div className={`personality-pin ${hobby.className}`} key={hobby.id}>{image}</div>
              )
            })}
          </div>
          {selectedShowcase ? createPortal(
            <div className="showcase-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveHobby(null) }}>
              <article className={`showcase-popup${showcaseId === 'music' ? ' showcase-popup-music' : ''}`} id="showcase-popup" role="dialog" aria-modal="true" aria-label={showcaseId === 'music' ? 'Music player' : undefined} aria-labelledby={showcaseId === 'music' ? undefined : 'showcase-title'}>
                <button className="personality-close showcase-close" type="button" aria-label="Close showcase" onClick={() => setActiveHobby(null)}>×</button>
                {showcaseId === 'music' ? <MusicPlayer tracks={getMusicTracks(musicPage)} /> : (
                  <>
                    <div className="showcase-heading">
                      <div><p className="eyebrow">THE OFF-SCREEN SIDE · {showcaseId?.toUpperCase()}</p><h2 id="showcase-title">{selectedShowcase.title}<span>.</span></h2></div>
                      <img src={personalityAsset(selectedShowcase.image)} alt="" />
                    </div>
                    {showcaseId === 'art' ? <ArtGallery markdown={artPage} /> : <article className="showcase-markdown">{renderMarkdown(selectedShowcase.content)}</article>}
                  </>
                )}
              </article>
            </div>,
            document.body,
          ) : null}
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
