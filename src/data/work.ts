export type ProjectShowcaseItem = {
  title: string
  category: string
  subtitle: string
  description: string
  features: string[]
  image: string
  imageAlt: string
  tags: string[]
  repositoryUrl?: string
  demoUrl?: string
  liveUrl?: string
}

function personalityAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^public\//, '')}`
}

function githubProjectSearch(projectTitle: string) {
  const query = encodeURIComponent(`user:TechWhizArt ${projectTitle}`)
  return `https://github.com/search?q=${query}&type=repositories`
}

export const selectedWorkProjects: ProjectShowcaseItem[] = [
  {
    title: 'ShopSphere',
    category: 'MICROSERVICES · E-COMMERCE',
    subtitle: 'A full-stack shopping platform.',
    description: 'Secure user and order management for a modern storefront.',
    features: ['Secure user and order management', 'Microservices architecture', 'Full-stack shopping experience'],
    image: personalityAsset('public/project-previews/shopsphere.svg'),
    imageAlt: 'ShopSphere storefront interface preview',
    tags: ['Spring Boot', 'Microservices', 'React', 'MySQL'],
    repositoryUrl:'https://github.com/TechWhizArt/ShopSphere.git',
    // liveUrl: 'https://your-deployed-site.example',
  },
  {
    title: 'Google Drive Clone',
    category: 'WEB APP · CLOUD',
    subtitle: 'Your files, safely in one place.',
    description: 'Cloud file storage with authentication, file management, and 28 GB of storage.',
    features: ['Secure authentication and file management', '28 GB of cloud storage', 'File delivery with Cloudinary'],
    image: personalityAsset('public/project-previews/cloudvault.svg'),
    imageAlt: 'CloudVault cloud storage dashboard preview',
    tags: ['React', 'Firebase', 'Cloudinary'],
    repositoryUrl: 'https://github.com/TechWhizArt/google-drive-clone.git',
  },
  {
    title: 'Online Reservation',
    category: 'DESKTOP APP · JAVA',
    subtitle: 'Making train bookings simple.',
    description: 'A Java-based train reservation system with authentication, ticket booking, PNR generation, and cancellation.',
    features: [
      'User registration and login',
      'Train booking with PNR generation',
      'Reservation retrieval and cancellation'
    ],
    image: personalityAsset('public/project-previews/reservation-system.svg'),
    imageAlt: 'Train reservation system preview',
    tags: ['Java', 'Swing', 'JDBC', 'SQLite'],
    repositoryUrl: 'https://github.com/TechWhizArt/OIBSIP/tree/34994e56831dfb8b64622f2e581c88d9693986aa/Java-Task1-OnlineReservationSystem',
    demoUrl: 'https://youtu.be/LZeBSV8bL8w?si=3XT7FGua1vRsUahu',
  },  
  {
    title: 'Digital Library',
    category: 'WEB APP · JAVA FULL STACK',
    subtitle: 'Modernizing library management.',
    description: 'A Spring Boot-based library management system with role-based access, book issuing, reservations, and automated fine calculation.',
    features: [
      'Role-based Admin and User authentication',
      'Book management, issuing, and reservations',
      'Automated overdue fine calculation and tracking'
    ],
    image: personalityAsset('public/project-previews/digital-library.svg'),
    imageAlt: 'Digital Library Management System preview',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'MySQL'],

    repositoryUrl: 'https://github.com/TechWhizArt/OIBSIP/tree/34994e56831dfb8b64622f2e581c88d9693986aa/Java-Task5-LibraryManagementSystem',
    demoUrl: 'https://youtu.be/TA9h2SAGTBs?si=cIvfFt5Jyyhqd_lH',
  },
  {
    title: '3D Portfolio Website',
    category: 'WEB APP · 3D EXPERIENCE',
    subtitle: 'Bringing creativity into an interactive 3D space.',
    description: 'A custom 3D portfolio featuring immersive environments, scroll-driven animations, and interactive project showcases.',
    features: [
      'Client-created 3D character and environment integration',
      'Scroll-driven 3D animations and interactive experiences',
      'Custom-designed portfolio sections, project gallery, and visual effects'
    ],
    image: personalityAsset('public/project-previews/3d-portfolio.svg'),
    imageAlt: 'Interactive 3D portfolio website preview',
    tags: ['React', 'TypeScript', 'Three.js', 'React Three Fiber'],
    repositoryUrl: 'https://github.com/TechWhizArt/portfolio_priyanshu.git',
    liveUrl: 'https://techwhizart.github.io/portfolio_priyanshu/',
  },
  {
    title: 'FlapFlap',
    category: 'GAME · GODOT',
    subtitle: 'A Flappy Bird-inspired game with a twist.',
    description: 'A collaborative game project featuring portal-based progression, custom-designed environments, and textures to create a distinctive gameplay experience.',
    features: [
      'Portal-based mechanics and level progression',
      'Custom-designed game textures and backgrounds',
      'Collaborative development using Godot'
    ],
    image: personalityAsset('public/project-previews/flapflap.svg'),
    imageAlt: 'FlapFlap game environment preview',
    tags: ['Godot', 'Game Design', 'Environment Art', 'Texture Design'],
    repositoryUrl: 'https://github.com/TechWhizArt/GodotGame.git',
    demoUrl: 'https://youtu.be/QbeE0rPZN5Q',
  },
  ...([
    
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

