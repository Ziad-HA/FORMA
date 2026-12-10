import { useEffect, useRef } from 'react'

// GSAP-powered page progress indicator, synced to the native scroll position.
export default function ScrollProgress() {
  const bar = useRef(null)

  useEffect(() => {
    let ctx
    let cancelled = false
    Promise.all([
      import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/+esm'),
      import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/ScrollTrigger/+esm'),
    ]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !bar.current) return
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.fromTo(bar.current, { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        })
      })
    }).catch(() => {
      if (bar.current) bar.current.classList.add('scroll-progress-fallback')
    })
    return () => { cancelled = true; ctx?.revert() }
  }, [])

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />
}
