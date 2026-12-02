import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import './HoldButton.css'

type Phase = 'idle' | 'holding' | 'done'
type Input = 'pointer' | 'key' | null
type Direction = 'right' | 'up'
type Size = 'sm' | 'md' | 'lg'

type HoldButtonProps = {
  children?: ReactNode
  doneLabel?: ReactNode
  icon?: ReactNode
  doneIcon?: ReactNode
  backgroundColor?: string
  fillColor?: string
  textColor?: string
  fillTextColor?: string
  size?: Size
  radius?: number
  fillDirection?: Direction
  holdTime?: number
  releaseTime?: number
  pressScale?: number
  wave?: boolean
  waveAmplitude?: number
  glow?: boolean
  resetAfter?: number
  disabled?: boolean
  onHoldStart?: () => void
  onHold?: () => void
  onTap?: () => void
  className?: string
  buttonRef?: (button: HTMLButtonElement | null) => void
  'aria-expanded'?: boolean
  'aria-controls'?: string
}

const TAP_MS = 250
const HIT_PAD = 10
const LINEAR = (t: number) => t
const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3)

export default function HoldButton({
  children = 'Hold to confirm',
  doneLabel = 'Done',
  icon = null,
  doneIcon = null,
  backgroundColor = '#27272a',
  fillColor = '#5227ff',
  textColor = '#f5f5f5',
  fillTextColor = '#ffffff',
  size = 'md',
  radius = 14,
  fillDirection = 'right',
  holdTime = 2000,
  releaseTime = 200,
  pressScale = 0.97,
  wave = true,
  waveAmplitude = 6,
  glow = true,
  resetAfter = 1200,
  disabled = false,
  onHoldStart,
  onHold,
  onTap,
  className = '',
  buttonRef: externalButtonRef,
  'aria-expanded': ariaExpanded,
  'aria-controls': ariaControls,
}: HoldButtonProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [input, setInput] = useState<Input>(null)
  const phaseRef = useRef<Phase>('idle')
  const inputRef = useRef<Input>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const gesture = useRef<{ pointerId: number | null; start: number; rect: DOMRect | null }>({ pointerId: null, start: 0, rect: null })
  const timers = useRef<{ complete: number | null; reset: number | null }>({ complete: null, reset: null })
  const motion = useRef<{ raf: number; progress: number; from: number; to: number; start: number }>({ raf: 0, progress: 0, from: 0, to: 0, start: 0 })
  const hintId = useId()

  const go = (next: Phase, kind: Input = null) => {
    phaseRef.current = next
    inputRef.current = kind
    setPhase(next)
    setInput(kind)
  }

  const clearTimers = () => {
    if (timers.current.complete !== null) window.clearTimeout(timers.current.complete)
    if (timers.current.reset !== null) window.clearTimeout(timers.current.reset)
    timers.current.complete = null
    timers.current.reset = null
  }

  const complete = () => {
    if (phaseRef.current !== 'holding') return
    if (performance.now() - gesture.current.start < holdTime - 50) return
    clearTimers()
    go('done', inputRef.current)
    onHold?.()
    if (resetAfter > 0) {
      timers.current.reset = window.setTimeout(() => {
        go('idle')
        drive(0, releaseTime, EASE_OUT)
      }, resetAfter)
    }
  }

  const drive = (to: number, duration: number, ease: (t: number) => number) => {
    const current = motion.current
    cancelAnimationFrame(current.raf)
    current.from = current.progress
    current.to = to
    current.start = performance.now()
    const step = (now: number) => {
      const t = duration > 0 ? Math.min(1, (now - current.start) / duration) : 1
      current.progress = current.from + (current.to - current.from) * ease(t)
      buttonRef.current?.style.setProperty('--hb-p', current.progress.toFixed(4))
      if (t < 1) {
        current.raf = requestAnimationFrame(step)
        return
      }
      current.raf = 0
      if (current.to === 1) complete()
    }
    current.raf = requestAnimationFrame(step)
  }

  const begin = (kind: Exclude<Input, null>) => {
    if (disabled || phaseRef.current !== 'idle') return false
    const button = buttonRef.current
    if (!button) return false
    gesture.current.start = performance.now()
    gesture.current.rect = button.getBoundingClientRect()
    go('holding', kind)
    onHoldStart?.()
    drive(1, holdTime, LINEAR)
    timers.current.complete = window.setTimeout(complete, holdTime + 100)
    return true
  }

  const release = ({ drifted = false }: { drifted?: boolean } = {}) => {
    if (phaseRef.current !== 'holding') return
    clearTimers()
    const held = performance.now() - gesture.current.start
    go('idle')
    drive(0, releaseTime, EASE_OUT)
    if (!drifted && held < TAP_MS) onTap?.()
  }

  const releaseRef = useRef(release)
  releaseRef.current = release

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !event.isPrimary || gesture.current.pointerId !== null) return
    if (!begin('pointer')) return
    gesture.current.pointerId = event.pointerId
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Pointer capture is optional; the button still works without it.
    }
  }

  const endPointer = (event: PointerEvent<HTMLButtonElement>, options: { drifted?: boolean } = {}) => {
    if (event.pointerId !== gesture.current.pointerId) return
    gesture.current.pointerId = null
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    } catch {
      // The browser may already have released the pointer capture.
    }
    release(options)
  }

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerId !== gesture.current.pointerId) return
    const rect = gesture.current.rect
    if (!rect) return
    const outside = event.clientX < rect.left - HIT_PAD || event.clientX > rect.right + HIT_PAD || event.clientY < rect.top - HIT_PAD || event.clientY > rect.bottom + HIT_PAD
    if (outside) endPointer(event, { drifted: true })
  }

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'touch') endPointer(event, { drifted: true })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Escape') {
      if (inputRef.current === 'key') release({ drifted: true })
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      if (!event.repeat) begin('key')
    }
  }

  const handleKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      if (inputRef.current === 'key') release()
    }
  }

  useLayoutEffect(() => {
    const button = buttonRef.current
    if (!button) return undefined
    const measure = () => {
      button.style.setProperty('--hb-w', `${button.offsetWidth}px`)
      button.style.setProperty('--hb-h', `${button.offsetHeight}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(button)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (phase !== 'holding') return undefined
    const cancel = () => releaseRef.current({ drifted: true })
    const onVisibility = () => {
      if (document.hidden) cancel()
    }
    window.addEventListener('blur', cancel)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('blur', cancel)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [phase])

  useEffect(() => {
    const currentTimers = timers.current
    const currentMotion = motion.current
    return () => {
      if (currentTimers.complete !== null) window.clearTimeout(currentTimers.complete)
      if (currentTimers.reset !== null) window.clearTimeout(currentTimers.reset)
      cancelAnimationFrame(currentMotion.raf)
    }
  }, [])

  const direction = fillDirection === 'up' ? 'up' : 'right'
  const labels = (
    <>
      <span className="hold-button__idle" aria-hidden={phase === 'done'}>
        {icon ? <span className="hold-button__icon">{icon}</span> : null}
        {children}
      </span>
      <span className="hold-button__done" aria-hidden={phase !== 'done'}>
        {doneIcon ? <span className="hold-button__icon">{doneIcon}</span> : null}
        {doneLabel}
      </span>
    </>
  )

  const buttonStyle = {
    '--hb-radius': `${radius}px`,
    '--hb-bg': backgroundColor,
    '--hb-fill': fillColor,
    '--hb-text': textColor,
    '--hb-fill-text': fillTextColor,
    '--hb-hold': `${holdTime}ms`,
    '--hb-cycles': holdTime / 1100,
    '--hb-release': `${releaseTime}ms`,
    '--hb-press': pressScale,
    '--hb-wave': `${wave ? waveAmplitude : 0}px`,
  } as CSSProperties

  return (
    <button
      ref={(button) => {
        buttonRef.current = button
        externalButtonRef?.(button)
      }}
      type="button"
      disabled={disabled}
      className={`hold-button hold-button--${size}${className ? ` ${className}` : ''}`}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      data-phase={phase}
      data-input={input ?? undefined}
      data-direction={direction}
      data-glow={glow ? 'true' : undefined}
      aria-describedby={hintId}
      style={buttonStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => endPointer(event)}
      onPointerCancel={(event) => endPointer(event, { drifted: true })}
      onLostPointerCapture={(event) => endPointer(event, { drifted: true })}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span className="hold-button__pulse" aria-hidden="true" />
      <span className="hold-button__label">{labels}</span>
      <span className="hold-button__clip" aria-hidden="true">
        <span className="hold-button__fill"><span className="hold-button__label hold-button__label--fill">{labels}</span></span>
        <span className="hold-button__crest" aria-hidden="true"><span className="hold-button__label hold-button__label--fill">{labels}</span></span>
      </span>
      <span id={hintId} className="hold-button__sr">Press and hold for {Math.round(holdTime / 100) / 10} seconds to confirm</span>
    </button>
  )
}
