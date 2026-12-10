import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Arrow } from '../components/Arrow'
import { CHAT_TO } from '../config'

export default function HomeHero() {
  const root = useRef(null)

  useEffect(() => {
    let ctx
    let cancelled = false
    import('https://cdn.jsdelivr.net/npm/gsap@3.14.2/+esm')
      .then(({ gsap }) => {
        if (cancelled || !root.current) return
        ctx = gsap.context(() => {
          gsap.fromTo(
            '.coach-hero-kicker, .coach-hero-title > *, .coach-hero-copy, .coach-hero-actions, .coach-hero-proof',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.1 }
          )
          gsap.fromTo('.coach-hero-photo', { scale: 1.08, opacity: 0 }, {
            scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.25,
          })
          gsap.to('.coach-hero-photo-glow', { opacity: 0.72, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }, root)
      })
      .catch(() => {
        if (root.current) root.current.classList.add('gsap-fallback')
      })
    return () => { cancelled = true; ctx?.revert() }
  }, [])

  return (
    <section className="coach-hero" id="top" ref={root}>
      <div className="coach-hero-backdrop" aria-hidden="true" />
      <div className="coach-hero-grid" aria-hidden="true" />
      <div className="coach-hero-layout">
        <div className="coach-hero-copy-col">
          <div className="coach-hero-kicker"><i /> ONLINE COACHING / BUILT AROUND YOU</div>
          <h1 className="coach-hero-title">
            <span>BUILD YOUR</span>
            <span className="accent-line">STRONGER <em>SELF.</em></span>
          </h1>
          <p className="coach-hero-copy">
            Training that fits your life. A plan made for your goals, real coaching in your corner,
            and progress you can actually track — wherever you train.
          </p>
          <div className="coach-hero-actions">
            <Link className="coach-hero-primary" to="/#packages">FIND YOUR COACHING PLAN <Arrow /></Link>
            <Link className="coach-hero-secondary" to={CHAT_TO}>LET’S TALK <span>↗</span></Link>
          </div>
          <div className="coach-hero-proof">
            <span><b>01</b> PERSONAL PLAN</span>
            <span><b>02</b> WEEKLY CHECK-INS</span>
            <span><b>03</b> REAL SUPPORT</span>
          </div>
        </div>
        <div className="coach-hero-visual coach-hero-visual-photo">
          <div className="coach-hero-photo-glow" aria-hidden="true" />
          <div className="coach-hero-photo" role="img" aria-label="Athlete training in a modern gym" />
          <div className="coach-hero-photo-caption"><span>01 / YOUR PLAN</span><b>TRAIN WITH PURPOSE.</b></div>
          <div className="coach-hero-float coach-float-top"><span className="float-icon">↗</span><div><b>YOUR GOAL</b><small>YOUR GAME PLAN</small></div></div>
          <div className="coach-hero-float coach-float-bottom"><span className="float-live" /><div><b>COACHING, NOT GUESSWORK</b><small>CONSISTENCY OVER QUICK FIXES</small></div></div>
          <div className="coach-hero-stamp">FORM<br/><strong>FOLLOWS</strong><br/>FOCUS.</div>
        </div>
      </div>
      <div className="coach-hero-bottom"><span>SCROLL TO EXPLORE</span><i /><span>FORMA / ONLINE FITNESS COACHING</span></div>
    </section>
  )
}
