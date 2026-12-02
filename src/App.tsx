import './App.css'
import './mdcss.css'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'
import type { FormEvent } from 'react'
import photographyPage from './showcase/photography.md?raw'
import artPage from './showcase/art.md?raw'
import musicPage from './showcase/music.md?raw'
import videoPage from './showcase/video-editing.md?raw'
import IdCard from './showcase/id/IdCard'
import PeriodicTable from './showcase/periodicTable/PeriodicTable'
import JourneySection from './showcase/journey/JourneySection'
import ArcList, { type ProjectShowcaseItem } from './showcase/arcList/ArcList'
import GooeyNav from './showcase/gooeyNav/GooeyNav'
import TechText from './showcase/techText/TechText'
import HoldButton from './showcase/holdButton/HoldButton'
import './retro.css'

const contactEmail = 'niharika.mailme123@gmail.com'

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

function AnimatedHeadingLine({ text, className = '' }: { text: string; className?: string }) {
  return (
    <TechText
      text={text}
      fontWeight={700}
      fontSize={150}
      reveal="letter"
      dashLength={4}
      dashGap={2}
      specks={15}
      intro="metrics"
      introDuration={2}
      clickKick
      guides={false}
      fontFamily="'DM Sans', 'Avenir Next', Avenir, sans-serif"
      letterSpacing={-0.055}
      accentColor="currentColor"
      reach={200}
      softness={0.7}
      lineStyle="dashed"
      strokeWidth={1.5}
      speed={1}
      bounce={0.4}
      selection
      labels
      color="currentColor"
      align="left"
      draggable
      sweep
      className={`tech-heading-line ${className}`.trim()}
    />
  )
}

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

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 2 38 24 60 16 44 32 62 46 39 41 32 63 25 41 2 48 20 32 3 17 26 24Z" fill="currentColor" />
    </svg>
  )
}


function personalityAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^public\//, '')}`
}

function githubProjectSearch(projectTitle: string) {
  const query = encodeURIComponent(`user:TechWhizArt ${projectTitle}`)
  return `https://github.com/search?q=${query}&type=repositories`
}

const selectedWorkProjects: ProjectShowcaseItem[] = [
  {
    title: 'ShopSphere',
    category: 'MICROSERVICES · E-COMMERCE',
    subtitle: 'A full-stack shopping platform.',
    description: 'Secure user and order management for a modern storefront.',
    features: ['Secure user and order management', 'Microservices architecture', 'Full-stack shopping experience'],
    image: personalityAsset('public/project-previews/shopsphere.svg'),
    imageAlt: 'ShopSphere storefront interface preview',
    tags: ['Spring Boot', 'Microservices', 'React', 'MySQL'],
    repositoryUrl: githubProjectSearch('ShopSphere'),
  },
  {
    title: 'CloudVault',
    category: 'WEB APP · CLOUD',
    subtitle: 'Your files, safely in one place.',
    description: 'Cloud file storage with authentication, file management, and 28 GB of storage.',
    features: ['Secure authentication and file management', '28 GB of cloud storage', 'File delivery with Cloudinary'],
    image: personalityAsset('public/project-previews/cloudvault.svg'),
    imageAlt: 'CloudVault cloud storage dashboard preview',
    tags: ['React', 'Firebase', 'Cloudinary'],
    repositoryUrl: githubProjectSearch('CloudVault'),
  },
  ...([
    ['Orbit Notes', 'PRODUCTIVITY · WEB APP', 'A calmer space for ideas.', 'A lightweight workspace for capturing notes and turning them into plans.', ['Fast searchable notes', 'Flexible project boards', 'Offline-friendly editing'], ['React', 'TypeScript', 'IndexedDB']],
    ['Bloom Budget', 'FINANCE · DASHBOARD', 'Make room for what matters.', 'A personal finance dashboard that makes everyday spending easier to understand.', ['Monthly spending insights', 'Custom savings goals', 'Clear category breakdowns'], ['React', 'Chart.js', 'CSS']],
    ['Northstar', 'TRAVEL · PLANNER', 'Find your next somewhere.', 'A trip planner for collecting places, routes, and the details in between.', ['Collaborative itineraries', 'Map-based place lists', 'Day-by-day planning'], ['Next.js', 'Maps API', 'PostgreSQL']],
    ['Morrow Market', 'E-COMMERCE · STOREFRONT', 'Good things, thoughtfully found.', 'A boutique marketplace with a clean discovery and checkout flow.', ['Curated product collections', 'Saved favorites', 'Simple checkout experience'], ['React', 'Stripe', 'Node.js']],
    ['Kindred Care', 'HEALTH · MOBILE APP', 'Small habits, steadier days.', 'A friendly habit companion for building routines around wellbeing.', ['Gentle daily reminders', 'Progress without pressure', 'Personal routine builder'], ['React Native', 'Expo', 'Firebase']],
    ['Studio Relay', 'CREATOR TOOLS · SAAS', 'Keep every project in motion.', 'A compact client portal for sharing creative work and gathering feedback.', ['Versioned file reviews', 'Client feedback threads', 'Project status overview'], ['Vue', 'Supabase', 'Tailwind']],
    ['Fieldnotes', 'SUSTAINABILITY · DATA', 'See the impact around you.', 'An interactive explorer for local environmental data and community reports.', ['Neighborhood data maps', 'Trend comparisons', 'Community observations'], ['D3.js', 'Python', 'FastAPI']],
    ['Daybreak Radio', 'AUDIO · DISCOVERY', 'A soundtrack for the in-between.', 'A music discovery experience built around moods, moments, and new artists.', ['Mood-based listening', 'Artist discovery cards', 'Personal playlists'], ['React', 'Web Audio', 'Spotify API']],
    ['Common Ground', 'COMMUNITY · PLATFORM', 'Bring good ideas together.', 'A community platform for proposing, discussing, and tracking local projects.', ['Idea boards and voting', 'Open discussion spaces', 'Progress updates'], ['Svelte', 'Supabase', 'TypeScript']],
    ['Pixel Pantry', 'FOOD · RECIPE APP', 'Make dinner from what’s here.', 'A recipe finder that starts with the ingredients already in your kitchen.', ['Ingredient-based search', 'Flexible servings', 'Saveable meal plans'], ['Angular', 'Node.js', 'MongoDB']],
  ] as [string, string, string, string, string[], string[]][]).map(([title, category, subtitle, description, features, tags], index) => {
    const colors = [['#d8e8d4', '#557b63'], ['#f2d7a5', '#b76548'], ['#d6e1f1', '#486a9b'], ['#f1d7d0', '#ad5747'], ['#d9e9e2', '#3f7d70']][index % 5]
    const artwork = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 500"><rect width="720" height="500" fill="${colors[0]}"/><circle cx="550" cy="145" r="135" fill="${colors[1]}" opacity=".16"/><path d="M0 405 Q170 300 330 400 T720 350 V500 H0Z" fill="${colors[1]}" opacity=".22"/><rect x="54" y="54" width="612" height="392" rx="20" fill="#fffdf4" opacity=".78"/><text x="88" y="150" fill="${colors[1]}" font-family="Arial,sans-serif" font-size="18" letter-spacing="4">SELECTED PROJECT</text><text x="88" y="232" fill="#1c251d" font-family="Arial,sans-serif" font-size="48" font-weight="700">${title}</text><text x="88" y="282" fill="#37443a" font-family="Arial,sans-serif" font-size="20">${subtitle}</text><rect x="88" y="330" width="160" height="42" rx="21" fill="${colors[1]}"/><text x="112" y="357" fill="white" font-family="Arial,sans-serif" font-size="14">EXPLORE ↗</text></svg>`
    return {
      title, category, subtitle, description,
      features,
      image: `data:image/svg+xml,${encodeURIComponent(artwork)}`,
      imageAlt: `${title} project preview`,
      tags,
      repositoryUrl: githubProjectSearch(title),
    }
  }),
]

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

const artCategories = ['Sketch', 'Watercolor painting'] as const
type Artwork = { image: string; category: (typeof artCategories)[number] }

function getArtworkIntro(markdown: string): string[] {
  const intro = markdown.split(/^##\s+/m, 1)[0]
  return intro
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.split('\n').filter((line) => !/^#\s+/.test(line.trim())).join(' ').trim())
    .filter(Boolean)
}

function getArtworks(markdown: string): Artwork[] {
  let category: Artwork['category'] | null = null
  const artworks: Artwork[] = []
  markdown.split('\n').forEach((line) => {
    const heading = /^##\s+(.+)$/.exec(line.trim())
    if (heading) {
      category = artCategories.find((item) => item.toLowerCase() === heading[1].trim().toLowerCase()) ?? null
      return
    }
    const image = /^!\[[^\]]*\]\((public\/[^)]+)\)$/.exec(line.trim())
    if (category && image) artworks.push({ image: image[1], category })
  })
  return artworks
}

function ArtGallery({ markdown }: { markdown: string }) {
  const [activeCategory, setActiveCategory] = useState<'All' | (typeof artCategories)[number]>('All')
  const intro = getArtworkIntro(markdown)
  const artworks = getArtworks(markdown)
  const visibleArtworks = activeCategory === 'All' ? artworks : artworks.filter((artwork) => artwork.category === activeCategory)

  return (
    <section className="art-gallery" aria-label="Artwork gallery">
      {intro.length > 0 && <div className="art-intro">{intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}
      <div className="art-filters" role="group" aria-label="Filter artwork by category">
        {(['All', ...artCategories] as const).map((category) => (
          <button className={activeCategory === category ? 'is-active' : ''} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
        ))}
      </div>
      {visibleArtworks.length ? (
        <div className="art-grid">
          {visibleArtworks.map((artwork) => (
            <figure className="art-card" key={artwork.image}>
              <img src={personalityAsset(artwork.image)} alt={artwork.category} />
            </figure>
          ))}
        </div>
      ) : <p className="art-empty-state">No pieces in this collection yet.</p>}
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
  let images: ReactNode[] = []
  let driveVideoCount = 0
  const flushImages = () => {
    if (images.length) blocks.push(<div className="showcase-gallery" key={`gallery-${blocks.length}`}>{images}</div>)
    images = []
  }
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
    const drivePreview = /^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)\/preview(?:\?[^\s]*)?$/.exec(line)
    const youtube = /^\[([^\]]+)\]\((https?:\/\/(?:www\.)?(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]+)[^)]*)\)$/.exec(line)
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(line)
    const bullet = /^[-*]\s+(.+)$/.exec(line)
    if (heading) {
      flushList()
      flushImages()
      const Tag = `h${heading[1].length + 1}` as 'h2' | 'h3' | 'h4'
      blocks.push(<Tag key={`heading-${index}`}>{heading[2]}</Tag>)
    } else if (image) {
      flushList()
      images.push(<figure className="showcase-figure" key={`image-${index}`}><img src={personalityAsset(image[2])} alt={image[1]} />{image[1] && <figcaption>{image[1]}</figcaption>}</figure>)
    } else if (drivePreview) {
      flushList()
      driveVideoCount += 1
      images.push(<figure className="showcase-figure showcase-drive-video" key={`drive-video-${index}`}><iframe src={`https://drive.google.com/file/d/${drivePreview[1]}/preview`} title={`Photography video ${driveVideoCount}`} loading="lazy" allow="autoplay; fullscreen" allowFullScreen /></figure>)
    } else if (youtube) {
      flushList()
      flushImages()
      blocks.push(<div className="showcase-video" key={`video-${index}`}><iframe src={`https://www.youtube-nocookie.com/embed/${youtube[3]}`} title={youtube[1]} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /><a href={youtube[2]} target="_blank" rel="noreferrer">OPEN ON YOUTUBE ↗</a></div>)
    } else if (link) {
      flushList()
      flushImages()
      blocks.push(<p key={`link-${index}`}><a href={link[2]} target="_blank" rel="noreferrer">{link[1]} ↗</a></p>)
    } else if (bullet) { flushImages(); list.push(bullet[1]) }
    else {
      flushList()
      flushImages()
      blocks.push(<p key={`paragraph-${index}`}>{line}</p>)
    }
  })
  flushList()
  flushImages()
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
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [palette, setPalette] = useState<'teal' | 'creative'>(() => {
    if (typeof window === 'undefined') return 'teal'
    return window.localStorage.getItem('portfolio-palette') === 'creative' ? 'creative' : 'teal'
  })
  const [activeHobby, setActiveHobby] = useState<string | null>(null)
  const [personalityOpen, setPersonalityOpen] = useState(false)
  const designerGateRef = useRef<HTMLButtonElement>(null)
  const personalityCloseRef = useRef<HTMLButtonElement>(null)
  const showcaseId = activeHobby === 'palette' ? 'art' : activeHobby
  const selectedShowcase = showcaseId ? showcases[showcaseId] : undefined
  const nextPalette = palette === 'teal' ? 'creative' : 'teal'
  const paletteName = palette === 'teal' ? 'steel teal' : 'creative sunshine'
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useEffect(() => {
    document.documentElement.dataset.palette = palette
    window.localStorage.setItem('portfolio-palette', palette)
  }, [palette])
  useEffect(() => {
    if (!personalityOpen) return
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    window.requestAnimationFrame(() => personalityCloseRef.current?.focus())
    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
    }
  }, [personalityOpen])
  function openShowcase(id: string) {
    setActiveHobby(activeHobby === id ? null : id)
  }

  return (
    <div className="portfolio" data-theme={theme} data-palette={palette}>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Niharika, home">Ni</a>
        <span className="topbar-note">Niharika</span>
        <GooeyNav
          items={navigationItems}
          initialActiveIndex={0}
          theme={theme}
          color={palette === 'creative' ? (theme === 'dark' ? '#e5bb25' : '#428f98') : (theme === 'dark' ? '#d39271' : '#864e3e')}
          activeTextColor={palette === 'creative' ? '#192522' : (theme === 'dark' ? '#292d28' : '#f8efdd')}
          size="sm"
          frame
          particleCount={15}
          spread={60}
          animationTime={600}
          timeVariance={300}
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect={false}
          onChange={(index, item) => console.log(index, item.label)}
        />
        <button
          className="palette-toggle"
          type="button"
          aria-label={`Switch to ${nextPalette === 'creative' ? 'creative sunshine' : 'steel teal'} palette`}
          title={`Color palette: ${paletteName}. Switch to ${nextPalette === 'creative' ? 'creative sunshine' : 'steel teal'}`}
          onClick={() => setPalette(nextPalette)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.4 1.4 0 0 1 1-2.4H17a4 4 0 0 0 4-4c0-4.5-4-8.2-9-8.2Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="10" cy="6.8" r="1"/><circle cx="14" cy="6.8" r="1"/><circle cx="17" cy="10" r="1"/></svg>
        </button>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
          )}
        </button>
      </header>

      <main id="home">
        <section id="about" className="intro-panel first-page" aria-labelledby="intro-title">
          <div className="intro-copy">

            <h2 className="tech-heading-a11y" id="intro-title">Curious questions. Useful software.</h2>
            <div className="tech-heading-lines tech-heading-intro" aria-hidden="true">
              <AnimatedHeadingLine text="Curious questions." className="tech-heading-intro-first" />
              <AnimatedHeadingLine text="Useful software." className="tech-heading-intro-second" />
            </div>
            <p className="intro-description">I’m a software developer passionate about building meaningful digital experiences. I work with Java, Spring Boot, React, and explore the possibilities of AI and machine learning. I love learning new technologies and bringing ideas to life, one project at a time.</p>
            <div className="intro-actions">
              <a className="intro-action intro-action-primary" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
              <a className="intro-action intro-action-secondary" href="#work">View Projects <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <span className="intro-sun" aria-hidden="true" />
          <IdCard theme={theme} palette={palette} />
        </section>

        <PeriodicTable />

        <section id="work" className="work-section has-project-scroller" aria-labelledby="work-title">
          <div className="work-heading">
            <div><p className="eyebrow light">SOME THINGS I’VE BEEN MAKING</p><h2 id="work-title">SELECTED<br />WORK<span>.</span></h2></div>
            <Sparkle className="work-sparkle" />
          </div>
          <ArcList items={selectedWorkProjects} />
        </section>

        <JourneySection />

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
          {/* <BundleStack /> */}
          <div className="contact-layout">
            <div className="contact-intro">
              <p className="eyebrow light">HAVE A GOOD ONE IN MIND?</p>
              <h2 className="tech-heading-a11y" id="contact-title">LET’S CONNECT.</h2>
              <div className="tech-heading-lines tech-heading-contact" aria-hidden="true">
                <AnimatedHeadingLine text="LET’S" className="tech-heading-contact-first" />
                <AnimatedHeadingLine text="CONNECT." className="tech-heading-contact-second" />
              </div>
              <div className="social-block">

                <div className="social-links" aria-label="Social profiles">
                  <a className="contact-email" href={`mailto:${contactEmail}`} aria-label={`Email ${contactEmail}`}>
                    <svg className="contact-app-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.75 5.75h16.5v12.5H3.75z" /><path d="m4.5 6.5 7.5 6 7.5-6" /></svg>
                  </a>
                  <a className="social-github" href="https://github.com/TechWhizArt" target="_blank" rel="noreferrer" aria-label="GitHub">
                    <svg className="contact-app-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.13-1.45 3.06-1.15 3.06-1.15.61 1.53.23 2.67.12 2.95.72.78 1.14 1.78 1.14 3.01 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
                  </a>
                  <a className="social-linkedin" href="https://linkedin.com/in/niharika-nika" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <svg className="contact-app-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.25 8.25a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 9.75h3.5V20.5H3.5zM9.25 9.75h3.35v1.47h.05c.47-.89 1.61-1.83 3.31-1.83 3.54 0 4.19 2.33 4.19 5.35v5.76h-3.5v-5.11c0-1.22-.02-2.8-1.71-2.8-1.72 0-1.99 1.34-1.99 2.71v5.2h-3.5V9.75Z" /></svg>
                  </a>
                  <a className="social-leetcode" href="https://leetcode.com/u/ihatebugs27" target="_blank" rel="noreferrer" aria-label="LeetCode">
                    <svg className="contact-app-icon contact-app-icon-leetcode" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.1 3.1-7.2 7.2a4.9 4.9 0 0 0 0 6.9l3.7 3.7a4.9 4.9 0 0 0 6.9 0l2.2-2.2" /><path d="m9.5 7.8 6.8 6.8M10.5 16.5h9" /></svg>
                  </a>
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
          <div className="designer-gate">
            <p id="designer-gate-hint">But hey, there's more to me than code.</p>
            <HoldButton
              buttonRef={(button) => { designerGateRef.current = button }}
              className="designer-gate-button"
              aria-expanded={personalityOpen}
              aria-controls="personality-reveal"
              doneLabel="Designer side revealed"
              backgroundColor="var(--surface)"
              fillColor="var(--teal-dark)"
              textColor="var(--ink)"
              fillTextColor="var(--on-accent)"
              size="md"
              radius={14}
              fillDirection="right"
              holdTime={2000}
              releaseTime={200}
              pressScale={0.97}
              wave
              waveAmplitude={6}
              glow
              resetAfter={1200}
              onHold={() => {
                setActiveHobby(null)
                setPersonalityOpen(true)
              }}
            >Hold to reveal my designer side</HoldButton>
          </div>
          <div className="contact-bottom"><span>BUILDING THINGS · MEERUT, INDIA</span><span>© {new Date().getFullYear()} NIHARIKA</span></div>
          <Sparkle className="contact-star" />
        </footer>
        <div
          id="personality-reveal"
          className={`personality-reveal${personalityOpen ? ' is-open' : ''}`}
          role="dialog"
          aria-modal={personalityOpen}
          aria-label="Designer side"
          aria-hidden={!personalityOpen}
          inert={!personalityOpen}
        >
          <section id="personality" className="personality-section" aria-label="Personality collage">
            <button
              ref={personalityCloseRef}
              className="personality-section-close"
              type="button"
              aria-label="Close designer side"
              onClick={() => {
                setActiveHobby(null)
                setPersonalityOpen(false)
                window.requestAnimationFrame(() => designerGateRef.current?.focus())
              }}
            >×</button>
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
        </div>

      </main>
    </div>
  )
}

export default App
