import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'

// Counts from 0 up to `to` the first time it scrolls into view, with a red
// progress bar tracking the count. Reduced motion (or no JS animation)
// shows the final number immediately — never a stuck 0.
// The look lives in CSS: .count[data-state='counting'|'done'|'static'].
export default function CountUp({ to, suffix = '', duration = 1.9, delay = 0, className = '' }) {
  const root = useRef(null)
  const num = useRef(null)
  const inView = useInView(root, { once: true, margin: '-60px' })
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!inView) return undefined
    const el = root.current
    const out = num.current
    if (!el || !out) return undefined
    if (reduced) {
      out.textContent = to.toLocaleString('en-US')
      el.style.setProperty('--p', '1')
      el.dataset.state = 'static'
      return undefined
    }
    el.dataset.state = 'counting'
    const controls = animate(0, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        out.textContent = Math.round(v).toLocaleString('en-US')
        el.style.setProperty('--p', String(to === 0 ? 1 : v / to))
      },
      onComplete: () => {
        out.textContent = to.toLocaleString('en-US')
        el.style.setProperty('--p', '1')
        el.dataset.state = 'done'
      },
    })
    return () => controls.stop()
  }, [inView, to, duration, delay, reduced])

  return (
    <span ref={root} className={`count ${className}`} data-state={reduced ? 'static' : 'idle'}>
      <span className="sr-only">
        {to.toLocaleString('en-US')}
        {suffix}
      </span>
      <span aria-hidden="true">
        <span ref={num} className="count-num">
          {reduced ? to.toLocaleString('en-US') : '0'}
        </span>
        <span className="count-suffix">{suffix}</span>
        <span className="count-bar" />
      </span>
    </span>
  )
}
