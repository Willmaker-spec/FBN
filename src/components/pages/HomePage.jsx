import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import coachDeniranImage from '../../assets/Coach Deniran Ortega.jpeg'
import ukahImage from '../../assets/PST. Ukah Ndubuisi Odigomma.jpg'
import amakaImage from '../../assets/Amaka Odigomma.jpeg'
import uchennaImage from '../../assets/PST. Uchenna Chukwu.jpeg'
import coachValentineImage from '../../assets/Coach Valentine OKOLI Chika.jpeg'
import { EventSummary } from '../events/EventSummary.jsx'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { ProgramCard } from '../ui/ProgramCard.jsx'
import { SectionHeading } from '../ui/SectionHeading.jsx'
import { Button } from '../ui/Button.jsx'
import { programmes } from '../../data/programmes.js'
import { findPhoto, photos } from '../../data/media.js'
import './HomePage.css'

const heroPhoto = findPhoto('fbn-community-photo-088.webp')
const communityPhoto = findPhoto('fbn-community-photo-032.webp')
const programmePhotos = {
  'fbn-community-photo-002.webp': findPhoto('fbn-community-photo-002.webp'),
  'fbn-community-photo-103.webp': findPhoto('fbn-community-photo-103.webp'),
  'fbn-community-photo-032.webp': findPhoto('fbn-community-photo-032.webp'),
}
const eventPhoto = findPhoto('fbn-community-photo-006.webp')

const impactMetrics = [
  { value: 170, suffix: '+', label: 'Footballers Connected', description: 'Players connected through FBNI.', icon: 'users' },
  { value: 10, suffix: '+', label: 'Community Outreach Events', description: 'Community outreach events delivered.', icon: 'calendar' },
  { value: 200, suffix: '+', label: 'Super Star Camp Participants', description: 'Participants in FBNI’s Super Star Camp.', icon: 'ball' },
  { value: 8, suffix: '+', label: 'Communities Reached', description: 'Communities reached through FBNI activities.', icon: 'pin' },
]

function ImpactCount({ value, suffix, label, animate }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!animate) return undefined

    const duration = 1200
    let startTime
    let frameId

    const updateCount = (timestamp) => {
      if (startTime === undefined) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easedProgress = 1 - ((1 - progress) ** 3)

      setCount(Math.floor(value * easedProgress))

      if (progress < 1) frameId = requestAnimationFrame(updateCount)
    }

    frameId = requestAnimationFrame(updateCount)

    return () => cancelAnimationFrame(frameId)
  }, [animate, value])

  return (
    <strong className="impact-card-value" aria-label={`${value}${suffix} ${label.toLowerCase()}`}>
      {animate ? count : value}{suffix}
    </strong>
  )
}

const leadershipRoles = [
  { name: 'PST. UKAH NDUBUISI ODIGOMMA', role: 'Founder & Vision Bearer', image: ukahImage },
  { name: 'COACH DENIRAN ORTEGA', role: 'FBNI Leadership', image: coachDeniranImage },
  { name: 'AMAKA ODIGOMMA', role: 'FBNI Leadership', image: amakaImage },
  { name: 'PST. UCHENNA CHURCH', role: 'FBNI Leadership', image: uchennaImage },
  { name: 'COACH VALENTINE OKOLI CHIKA', role: 'FBNI Leadership', image: coachValentineImage },
]

function HomePage() {
  const impactSectionRef = useRef(null)
  const [countUpStarted, setCountUpStarted] = useState(false)

  useEffect(() => {
    const section = impactSectionRef.current

    if (!section) return undefined

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (motionPreference.matches || !('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('impact-section--visible')
        if (!motionPreference.matches) setCountUpStarted(true)
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.18 })

    section.classList.add('impact-section--animate')
    observer.observe(section)

    return () => {
      observer.disconnect()
      section.classList.remove('impact-section--animate', 'impact-section--visible')
    }
  }, [])

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-image">
          <img src={heroPhoto?.src} alt="Football officials and players gathered together on the pitch" fetchPriority="high" />
        </div>
        <div className="home-hero-shade" />
        <Container className="home-hero-content">
          <p className="hero-eyebrow"><Icon name="ball" size={15} /> Faith in the game. Purpose in every player.</p>
          <h1>More than<br />a beautiful game.</h1>
          <p className="hero-lede">
            Football is our platform. Faith is our foundation. We bring the two together to encourage a life of purpose, on and off the pitch.
          </p>
          <div className="hero-actions">
            <Button to="/contact" variant="gold">Connect with FBNI</Button>
            <Link to="/programmes" className="hero-text-link">Explore our programmes <Icon name="arrow" size={16} /></Link>
          </div>
          <p className="hero-motto">Bringing God&apos;s Spiritual Orderliness in the Beautiful Game.</p>
        </Container>
        <span className="hero-index">FBNI&nbsp; · &nbsp;01</span>
      </section>

      <section className="welcome-section">
        <Container className="welcome-layout">
          <div className="welcome-copy">
            <p className="section-eyebrow">A ministry with a clear purpose</p>
            <h2>Where faith finds<br /><em>its place on the field.</em></h2>
            <p>At Christian Footballers INT&apos;L Network is Incorporated (FBNI), Christian faith and football come together. We believe the beautiful game can be a place for connection, character and purpose.</p>
            <Link to="/about" className="simple-link">Meet FBNI <Icon name="arrow" size={16} /></Link>
          </div>
          <figure className="welcome-image">
            <img src={communityPhoto?.src} alt="Young footballers gathered together at their local pitch" loading="lazy" />
            <figcaption><Icon name="ball" size={15} /> People first. Football always.</figcaption>
          </figure>
        </Container>
      </section>

      <section className="impact-section" ref={impactSectionRef}>
        <Container className="impact-container">
          <div className="impact-heading">
            <div className="impact-heading-copy">
              <p className="section-eyebrow">Our progress, reported with integrity</p>
              <h2>Our Impact &amp; Achievements</h2>
            </div>
            <div className="impact-heading-aside">
              <p>Through faith, football, and community, we are creating meaningful connections, inspiring lives, and making a lasting impact.</p>
              <span className="impact-achievement-note"><span aria-hidden="true" /> Verified achievements to date</span>
            </div>
          </div>
          <div className="impact-grid">
            {impactMetrics.map((metric) => (
              <article className="impact-card" key={metric.label}>
                <div className="impact-card-topline">
                  <Icon name={metric.icon} size={22} />
                </div>
                <h3 className="impact-card-title">{metric.label}</h3>
                <ImpactCount
                  value={metric.value}
                  suffix={metric.suffix}
                  label={metric.label}
                  animate={countUpStarted}
                />
                <p className="impact-card-description">{metric.description}</p>
                <span className="impact-card-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="programmes-section">
        <Container>
          <div className="programmes-heading">
            <SectionHeading
              eyebrow="The FBNI community"
              title={<>A place to grow,<br /><em>on and off the pitch.</em></>}
              copy="Faith and football are at the heart of what brings us together."
            />
            <Link className="simple-link" to="/programmes">All programme areas <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="programmes-grid">
            {programmes.map((programme) => (
              <ProgramCard
                key={programme.number}
                {...programme}
                image={programmePhotos[programme.imageName]?.src}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="testimonials-section">
        <Container className="testimonials-layout">
          <div>
            <p className="section-eyebrow">Community voices</p>
            <h2>Faith and football,<br /><em>in their own words.</em></h2>
          </div>
          <div className="testimonials-copy">
            <p>Participant video stories will be featured here once the testimonial clips have been confirmed. Browse the full photo and video collection in the meantime.</p>
            <Link to="/gallery" className="simple-link">Explore the media collection <Icon name="arrow" size={16} /></Link>
          </div>
        </Container>
      </section>

      <section className="home-event">
        <div className="home-event-background" aria-hidden="true">
          <img src={eventPhoto?.src} alt="" loading="lazy" />
        </div>
        <Container className="home-event-layout">
          <div className="home-event-copy">
            <p className="section-eyebrow">A gathering for footballers</p>
            <h2>Faith is better<br /><em>when shared.</em></h2>
            <p>Explore details from FBNI&apos;s one-day crusade for footballers in Owerri, and contact us to hear about future gatherings.</p>
            <Button to="/contact" variant="outline-light">Enquire about future events</Button>
          </div>
          <EventSummary />
        </Container>
      </section>
      <section className="leadership-section">
        <Container>
          <div className="leadership-heading">
            <p className="section-eyebrow">The people behind FBNI</p>
            <h2>Our <em>Leadership</em></h2>
            <p>Meet the dedicated leaders guiding our mission to transform lives through faith, football, and community.</p>
          </div>
          <div className="leadership-grid">
            {leadershipRoles.map((leader) => (
              <article className="leadership-card" key={leader.name}>
                <img
                  className={`leadership-portrait${leader.name === 'AMAKA ODIGOMMA' ? ' leadership-portrait-amaka' : ''}`}
                  src={leader.image}
                  alt={leader.name}
                  loading="lazy"
                />
                <div className="leadership-profile">
                  <p className="leadership-role">{leader.role}</p>
                  <h3>{leader.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-gallery">
        <Container>
          <div className="home-gallery-heading">
            <SectionHeading
              eyebrow="From the FBNI media collection"
              title={<>The game, through<br /><em>our own eyes.</em></>}
            />
            <Link className="simple-link" to="/gallery">Explore the gallery <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="home-gallery-preview">
            {[heroPhoto, communityPhoto, findPhoto('fbn-community-photo-003.webp') ?? photos[12]].filter(Boolean).map((photo, index) => (
              <Link className={`preview-photo preview-photo-${index + 1}`} to="/gallery" key={photo.id}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default HomePage
