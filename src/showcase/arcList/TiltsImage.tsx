import { useRef } from 'react'
import type { PointerEvent, ReactNode } from 'react'

const MAX_TILT = 9 // degrees at the very edge of the image

/**
 * Drop-in replacement for <div className="arc-project-image">.
 * Tilts away from the pointer (the spot you "press" sinks in) and moves a
 * soft shine to follow it. All motion is done in CSS through the variables
 * --rx, --ry (tilt) and --mx, --my (shine position).
 */
export default function TiltImage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width   // 0 → 1, left → right
    const py = (event.clientY - rect.top) / rect.height   // 0 → 1, top → bottom
    node.style.setProperty('--ry', `${((px - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`)
    node.style.setProperty('--rx', `${(-(py - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`)
    node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  }

  const onLeave = () => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--rx', '0deg')
    node.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      className="arc-project-image is-tilt"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
      <span className="arc-project-shine" aria-hidden="true" />
    </div>
  )
}