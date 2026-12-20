import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { Arrow } from './Arrow'
import { CHAT_TO } from '../config'

export default function HomeHero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.fh-in', { y: 24, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out' })
      gsap.from('.fh-photo img', { scale: 1.08, duration: 1.4, ease: 'power2.out' })
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="fh" id="top" ref={root}>
      <div className="fh-layout">
        <div className="fh-copy">
          <p className="fh-kicker fh-in">1:1 online coaching</p>
          <h1 className="fh-title fh-in">
            Your coach.<br />Your plan.<br /><em>Anywhere.</em>
          </h1>
          <p className="fh-lede fh-in">
            I’m Coach Karim. I build your training and nutrition plan, review your form
            and check in with you every week.
          </p>
          <div className="fh-actions fh-in">
            <Link className="fh-btn fh-btn-main" to="/#packages">Start your plan <Arrow /></Link>
            <Link className="fh-btn fh-btn-ghost" to={CHAT_TO}>Demo notice</Link>
          </div>
          <ul className="fh-points fh-in">
            <li>Personal plan</li>
            <li>Form reviews</li>
            <li>Weekly check-ins</li>
          </ul>
          <p className="muted fh-in" style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
            Concept / sample project — coach, stats, reviews and checkout are
            illustrative demo content.
          </p>
        </div>
        <div className="fh-visual">
          <figure className="fh-photo">
            <img src="/images/film.jpg" alt="Coach training with a cable bar" fetchPriority="high" />
            <figcaption>
              <b>Coach Karim</b>
              <span>Strength &amp; nutrition coach</span>
            </figcaption>
          </figure>
          <div className="fh-card fh-in">
            <i aria-hidden="true" />
            <div>
              <b>Weekly check-in</b>
              <span>Your plan adjusts with your progress</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
