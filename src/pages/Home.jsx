import { useRef, useState } from 'react'
import HomeHero from '../components/HomeHero'
import CoachIntro from '../components/CoachIntro'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { Arrow } from '../components/Arrow'
import Payment from '../components/Payment'
import ImageReveal from '../components/ImageReveal'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import SpotCard from '../components/SpotCard'
import SplitText from '../components/SplitText'
import StatsGrid from '../components/StatsGrid'
import { CHAT_TO } from '../config'
import { PACKAGES, PROGRAMS, money } from '../data'
import { t } from '../text'

const STEPS = ['s1', 's2', 's3', 's4']


export default function Home() {
  return (
    <>
      <HomeHero />
      <CoachIntro />
      <HowItWorks />
      <Technique />
      <Programs />
      <Stats />
      <Feedback />
      <Packages />
      <Payment />
      <CtaGym />
    </>
  )
}

function Stats() {
  return (
    <section className="section" id="results">
      <Reveal className="impact" y={30}>
        <div className="impact-head">
          <div>
            <p className="eyebrow">{t('impact.eyebrow')}</p>
            <SplitText text={t('impact.title')} />
          </div>
          <p className="lede">{t('impact.copy')}</p>
        </div>
        <StatsGrid />
      </Reveal>
    </section>
  )
}

function Technique() {
  return (
    <section className="section" id="technique">
      <div className="tech-wrap">
        <ImageReveal
          className="tech-photo"
          src="/images/technique.jpg"
          alt="Athlete mastering the bar path"
        >
          <span className="shot-label">{t('tech.photo')}</span>
        </ImageReveal>

        <div className="tech-side">
          <div>
            <p className="eyebrow">{t('tech.eyebrow')}</p>
            <SplitText text={t('tech.title')} />
            <Reveal delay={0.2}>
              <p className="lede muted" style={{ marginTop: '1.2rem' }}>
                {t('tech.copy')}
              </p>
            </Reveal>
          </div>
          <RevealGroup className="tech-grid" stagger={0.14}>
            <RevealItem className="tech-card lead" as="article">
              <p className="eyebrow">{t('tech.rule.eyebrow')}</p>
              <h3 style={{ fontSize: '2.2rem' }}>{t('tech.rule')}</h3>
            </RevealItem>
            <RevealItem className="tech-card card-cue" as="article">              <p className="eyebrow">{t('tech.cue.eyebrow')}</p>
              <h3>{t('tech.cue.title')}</h3>
              <p className="muted" style={{ marginTop: '0.8rem' }}>
                {t('tech.cue.text')}
              </p>
            </RevealItem>
            <RevealItem className="tech-card card-film" as="article">              <p className="eyebrow">{t('tech.film.eyebrow')}</p>
              <h3>{t('tech.film.title')}</h3>
              <p className="muted" style={{ marginTop: '0.8rem' }}>
                {t('tech.film.text')}
              </p>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}

function Programs() {
  const [active, setActive] = useState(1)
  return (
    <section className="section" id="program">
      <div className="section-head">
        <div>
          <p className="eyebrow">{t('programs.eyebrow')}</p>
          <SplitText text={t('programs.title')} />
        </div>
      </div>
      <RevealGroup className="program-grid fan-deck" stagger={0.13}>
        {PROGRAMS.map((p, i) => (
          <SpotCard
            key={p.code}
            fanIndex={i}
            fanTotal={PROGRAMS.length}
            active={active === i}
            onActivate={() => setActive(i)}
          >
            <span className="spot-num">{p.code}</span>
            <span className="spot-pill">{p.weeks}</span>
            <h3>{p.title}</h3>
            <p className="muted">{p.copy}</p>
          </SpotCard>
        ))}
      </RevealGroup>
    </section>
  )
}




function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="section-head">
        <div>
          <p className="eyebrow">{t('how.eyebrow')}</p>
          <SplitText text={t('how.title')} />
        </div>
        <p className="lede muted">{t('how.copy')}</p>
      </div>
      <RevealGroup as="ol" className="steps" stagger={0.18}>
        {STEPS.map((s, i) => (
          <RevealItem as="li" className="step" key={s}>
            <motion.span
              className="step-line"
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1, delay: 0.2 } } }}
              aria-hidden="true"
            />
            <span className="step-num">0{i + 1}</span>
            <h3>{t(`about.${s}.title`)}</h3>
            <p className="muted">{t(`about.${s}.text`)}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}

function Packages() {
  const [active, setActive] = useState(1)
  return (
    <section className="section" id="packages">
      <div className="section-head">
        <div>
          <p className="eyebrow">{t('packages.eyebrow')}</p>
          <SplitText text={t('packages.title')} />
        </div>
        <p className="lede muted">{t('packages.copy')}</p>
      </div>
      <RevealGroup className="pack-grid fan-deck" stagger={0.15}>
        {PACKAGES.map((p, i) => (
          <SpotCard
            className={p.featured ? 'pack featured' : 'pack'}
            key={p.id}
            fanIndex={i}
            fanTotal={PACKAGES.length}
            active={active === i}
            onActivate={() => setActive(i)}
          >
            <p className="tag">{p.tag}</p>
            <h3>{p.name}</h3>
            <p className="price">
              {money(p.price)}
              <small>{p.cadence}</small>
            </p>
            <p className="muted" style={{ margin: '0.8rem 0' }}>
              {p.blurb}
            </p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link
              className="btn btn-primary"
              to="/#payment"
              onClick={() => {
                try {
                  sessionStorage.setItem('nobi-pack', p.id)
                } catch {
                  /* storage unavailable */
                }
                window.dispatchEvent(new Event('nobi-pack'))
              }}
            >
              {t('packages.subscribe')}
            </Link>
          </SpotCard>
        ))}
      </RevealGroup>
    </section>
  )
}

// Sample reviews for this demo project, not real clients.
const REVIEWS = [
  ['The plan fits my work shifts, so I finally stopped skipping weeks.', 'Strength program'],
  ['Sending a video and getting clear notes back fixed my squat.', 'Technique reviews'],
  ['The weekly check-in keeps me honest without feeling pushed.', 'Fat loss program'],
]

function Feedback() {
  return (
    <section className="section" id="feedback">
      <div className="section-head">
        <div><p className="eyebrow">{t('feedback.eyebrow')}</p><SplitText text={t('feedback.title')} /></div>
        <p className="lede muted">Sample reviews, written for this demo project.</p>
      </div>
      <RevealGroup className="review-grid" stagger={0.12}>
        {REVIEWS.map(([quote, program], i) => (
          <RevealItem as="figure" className="review" key={program}>
            <blockquote>{quote}</blockquote>
            <figcaption><b>Sample client {i + 1}</b><span>{program}</span></figcaption>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}

function CtaGym() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section className="cta-gym" ref={ref}>
      <motion.img className="cta-gym-bg" src="/images/gym.jpg" alt="" loading="lazy" style={{ y }} />
      <div className="cta-gym-shade" aria-hidden="true" />
      <SplitText text={t('cta.title')} />
      <Reveal delay={0.2}>
        <p className="lede">{t('cta.text')}</p>
        <div className="actions-nobi">
          <Link className="btn-main-nobi" to="/#packages">
            {t('hero.join')} <Arrow />
          </Link>
          <Link className="btn-ghost-nobi" to={CHAT_TO}>
            {t('cta.btn')}
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  if (sent) {
    return (
      <section className="section" id="contact">
        <div className="success">
          <p className="eyebrow">{t('contact.done.eyebrow')}</p>
          <h2>{t('contact.done.title')}</h2>
        </div>
      </section>
    )
  }

  return (
    <section className="section" id="contact">
      <div className="contact-grid">
        <div>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h2>{t('contact.title')}</h2>
          <p className="lede" style={{ marginTop: '1rem' }}>
            {t('contact.copy')}
          </p>
        </div>
        <form
          className="form-grid"
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
        >
          <label>
            {t('contact.name')}
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            {t('contact.email')}
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="span-2">
            {t('contact.message')}
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <button className="btn btn-primary span-2" type="submit">
            {t('contact.send')}
          </button>
        </form>
      </div>
    </section>
  )
}
