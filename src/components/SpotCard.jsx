import { motion } from 'motion/react'
import { itemVariants } from '../lib/motion'

// Interactive card: fanned at rest, tilts toward the cursor, and comes
// forward on hover / focus / tap. The outer motion element owns the reveal
// animation; the inner .spot owns fan + tilt transforms so the two never
// fight over `transform`.
// fanIndex/fanTotal place the card in its deck; `active` is the card the
// user last tapped or focused (mobile bring-forward), `onActivate` reports it.
export default function SpotCard({
  as = 'article',
  className = '',
  children,
  fanIndex = null,
  fanTotal = 1,
  active = false,
  onActivate,
  ...rest
}) {
  const Tag = motion[as]
  const fanned = fanIndex !== null && fanTotal > 1
  const offset = fanned ? fanIndex - (fanTotal - 1) / 2 : 0
  const style = fanned
    ? {
        '--fan-rot': `${(offset * 2.1).toFixed(2)}deg`,
        '--fan-y': `${Math.round(Math.abs(offset) * 9)}px`,
        '--fan-z': active ? 6 : fanTotal - Math.abs(Math.round(offset)),
      }
    : undefined

  function onMove(e) {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
    // Tilt only for a real cursor, and never under reduced motion.
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`)
  }

  function onLeave(e) {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  function onClick(e) {
    // Tapping the card brings it forward; tapping a real link/button inside
    // it must keep doing its own job.
    if (e.target.closest('a, button')) return
    onActivate?.()
  }

  function onKeyDown(e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
      e.preventDefault()
      onActivate?.()
    }
  }

  return (
    <Tag className="fan-item" variants={itemVariants}>
      <div
        className={`spot ${className}`}
        style={style}
        data-fanned={fanned || undefined}
        data-active={active || undefined}
        tabIndex={onActivate ? 0 : undefined}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onActivate ? onClick : undefined}
        onFocus={onActivate ? () => onActivate() : undefined}
        onKeyDown={onActivate ? onKeyDown : undefined}
        {...rest}
      >
        {children}
      </div>
    </Tag>
  )
}
