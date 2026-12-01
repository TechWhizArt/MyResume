import Lanyard from './Lanyard'
import './id-card.css'

const cardAssets = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}general`

type IdCardProps = {
  theme: 'light' | 'dark'
  palette: 'teal' | 'creative'
}

export default function IdCard({ theme, palette }: IdCardProps) {
  const creativePalette = palette === 'creative'
  const strapColor = creativePalette
    ? (theme === 'dark' ? '#347e83' : '#317a80')
    : (theme === 'dark' ? '#2d4b49' : '#365854')

  return (
    <Lanyard
      className="id-lanyard"
      style={{ width: '100%', height: '100%' }}
      frontImage={`${cardAssets}/front.png`}
      backImage={`${cardAssets}/back.png`}
      imageFit="cover"
      cardColor={creativePalette ? (theme === 'dark' ? '#202d2d' : '#f2efcb') : (theme === 'dark' ? '#263b3c' : '#cfb580')}
      orientation="landscape"
      finish="glossy"
      cornerRadius={0.3}
      size={0.6}
      anchor="right"
      strapLength={0.42}
      strapColor={strapColor}
      strapWidth={0.65}
      metal="silver"
      gravity={1}
      damping={0.7}
      elasticity={0.25}
      breeze={0}
      interactive
      intro
    />
  )
}
