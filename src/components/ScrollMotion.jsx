import { useEffect } from 'react'

// Lightweight GSAP scroll reveals for editorial headings and the empty content slots.
export default function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let ctx
    let cancelled = false
    Promise.all([
      import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/+esm'),
      import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/ScrollTrigger/+esm'),
    ]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const isTouch = window.matchMedia('(pointer: coarse)').matches
      ctx = gsap.context(() => {
        gsap.utils.toArray('.section-head, .coach-placeholder, .coach-updates-empty').forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: isTouch ? 18 : 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: isTouch ? 0.55 : 0.8,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: element,
                start: 'top 91%',
                once: true,
              },
            },
          )
        })
      })
      if (document.querySelector('.coach-hero')) {
        gsap.to('.coach-hero-photo', {
          yPercent: isTouch ? -3 : -8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.coach-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        })
        gsap.to('.coach-hero-grid', {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.coach-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        })
      }
      ScrollTrigger.refresh()
    }).catch(() => {
      document.documentElement.classList.add('gsap-scroll-fallback')
    })
    return () => { cancelled = true; ctx?.revert() }
  }, [])

  return null
}
