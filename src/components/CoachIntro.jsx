import { Link } from 'react-router-dom'
import { Arrow } from './Arrow'
import Reveal from './Reveal'

const FACTS = [
  ['8 years', 'Coaching experience'],
  ['Certified', 'Strength & conditioning'],
  ['Certified', 'Sports nutrition'],
]

export default function CoachIntro() {
  return (
    <section className="section" id="coach">
      <Reveal className="coach-intro">
        <img src="/images/cue.jpg" alt="Hand gripping a dumbbell on the rack" loading="lazy" />
        <div>
          <p className="eyebrow">Meet your coach</p>
          <h2>Coach Karim</h2>
          <p className="lede muted">
            I coach busy people who want to get stronger without guessing. You get a plan that fits
            your schedule, clear feedback on your lifts, and honest check-ins.
          </p>
          <ul className="coach-facts">
            {FACTS.map(([value, label]) => (
              <li key={label}><b>{value}</b><span>{label}</span></li>
            ))}
          </ul>
          <Link className="btn btn-ghost" to="/about">More about me <Arrow /></Link>
        </div>
      </Reveal>
    </section>
  )
}
