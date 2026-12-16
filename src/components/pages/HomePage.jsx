import { Link } from 'react-router-dom'
import founderVideo from '../../assets/portraits/fbn-founder-portrait.webm'
import founderVideoPoster from '../../assets/posters/fbn-founder-video-poster.webp'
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

const heroPhoto = findPhoto('fbn-community-photo-013.webp')
const communityPhoto = findPhoto('fbn-community-photo-032.webp')
const programmePhotos = {
  'fbn-community-photo-002.webp': findPhoto('fbn-community-photo-002.webp'),
  'fbn-community-photo-103.webp': findPhoto('fbn-community-photo-103.webp'),
  'fbn-community-photo-032.webp': findPhoto('fbn-community-photo-032.webp'),
}
const eventPhoto = findPhoto('fbn-community-photo-006.webp')

const firstYearTargets = [
  { value: '100+', label: 'Footballers to connect with' },
  { value: '5+', label: 'Community outreach events' },
  { value: '50+', label: 'Superstar Camp participants' },
  { value: '3+', label: 'Communities to reach' },
]

const leadershipRoles = [
  { role: 'Founder', name: 'Pst. Ukah Ndubuisi Odigomma' },
  { role: 'Coordinators' },
  { role: 'Ministry leaders' },
]

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-image">
          <img src={heroPhoto?.src} alt="A coach leads young footballers through a training session on the pitch" fetchPriority="high" />
        </div>
        <div className="home-hero-shade" />
        <Container className="home-hero-content">
          <p className="hero-eyebrow"><Icon name="ball" size={15} /> Faith in the game. Purpose in every player.</p>
          <h1>More than<br />a beautiful game.</h1>
          <p className="hero-lede">
            Football is our platform. Faith is our foundation. We bring the two together to encourage a life of purpose, on and off the pitch.
          </p>
          <div className="hero-actions">
            <Button to="/contact" variant="gold">Join Our Community</Button>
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

      <section className="impact-section">
        <Container>
          <div className="impact-heading">
            <p className="section-eyebrow">Our first-year goals</p>
            <h2>Small steps.<br /><em>Lasting impact.</em></h2>
            <p>These are targets for the year ahead, not claims about work already completed.</p>
          </div>
          <div className="impact-grid">
            {firstYearTargets.map((target) => (
              <article className="impact-item" key={target.label}>
                <strong>{target.value}</strong>
                <span>{target.label}</span>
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
            <Button to="/contact" variant="outline-light">Ask about future events</Button>
          </div>
          <EventSummary />
        </Container>
      </section>
      <section className="leadership-section">
        <Container>
          <div className="leadership-heading">
            <p className="section-eyebrow">The people behind FBNI</p>
            <h2>Our <em>leadership.</em></h2>
            <p>Meet FBNI&apos;s founder and vision bearer. Coordinator and ministry leader profiles will be added as details are confirmed.</p>
          </div>
          <div className="leadership-grid">
            {leadershipRoles.map((leader) => {
              const isFounder = leader.role === 'Founder'

              return (
                <article
                  className={`leadership-card${isFounder ? ' leadership-card-founder' : ''}`}
                  key={leader.role}
                >
                  {isFounder ? (
                    <>
                      <video
                        className="leadership-portrait-video"
                        src={founderVideo}
                        poster={founderVideoPoster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                      />
                      <div className="leadership-founder-profile">
                        <p className="leadership-founder-role">Founder &amp; Vision Bearer</p>
                        <h3>{leader.name}</h3>
                        <p className="leadership-founder-details">
                          Christian Footballers INT&apos;L Network is Incorporated, known as FBNI.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="leadership-mark" aria-hidden="true">{leader.role.charAt(0)}</span>
                      <h3>{leader.role}</h3>
                      <p>Profile details coming soon.</p>
                    </>
                  )}
                </article>
              )
            })}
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
