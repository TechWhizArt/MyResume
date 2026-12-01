import Stack from './Stack'
import './bundle.css'

const gameImages = ['2.jpg', '3.jpeg']
const gamesBase = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}games/`

export default function BundleStack() {
  return (
    <div className="footer-bundle" aria-label="Game projects">
      <Stack
        layout="fan"
        sendToBackOnClick={false}
        cards={gameImages.map((image, index) => {
          const src = `${gamesBase}${image}`
          return <img key={src} src={src} alt={`Game project ${index + 1}`} draggable={false} />
        })}
        visible={3}
        spread={0.5}
        depth={0.5}
        radius={16}
        frame={0}
        frameColor="#ffffff"
        shadow
        tilt={30}
        threshold={90}
        speed={1}
        autoplay={false}
        autoplayDelay={3000}
        pauseOnHover={false}
      />
    </div>
  )
}
