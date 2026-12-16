import { Link } from 'react-router-dom'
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

const heroPhoto = findPhoto('IMG-20261201-WA0046.jpg')
const communityPhoto = findPhoto('IMG-20261201-WA0084.jpg')
const programmePhotos = {
  'IMG-20261201-WA0023.jpg': findPhoto('IMG-20261201-WA0023.jpg'),
  'IMG-20261202-WA0038.jpg': findPhoto('IMG-20261202-WA0038.jpg'),
  'IMG-20261201-WA0084.jpg': findPhoto('IMG-20261201-WA0084.jpg'),
}
const eventPhoto = findPhoto('IMG-20261201-WA0031.jpg')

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
            <Button to="/about" variant="gold">Discover FBN</Button>
            <Link to="/programmes" className="hero-text-link">Explore our programmes <Icon name="arrow" size={16} /></Link>
          </div>
          <p className="hero-motto">Bringing God&apos;s Spiritual Orderliness in the Beautiful Game.</p>
        </Container>
        <span className="hero-index">FBN&nbsp; · &nbsp;01</span>
      </section>

      <section className="welcome-section">
        <Container className="welcome-layout">
          <div className="welcome-copy">
            <p className="section-eyebrow">A ministry with a clear purpose</p>
            <h2>Where faith finds<br /><em>its place on the field.</em></h2>
            <p>Football Believers Network International brings Christian faith and football together. We believe the beautiful game can be a place for connection, character and purpose.</p>
            <Link to="/about" className="simple-link">Meet FBN <Icon name="arrow" size={16} /></Link>
          </div>
          <figure className="welcome-image">
            <img src={communityPhoto?.src} alt="Young footballers gathered together at their local pitch" loading="lazy" />
            <figcaption><Icon name="ball" size={15} /> People first. Football always.</figcaption>
          </figure>
        </Container>
      </section>

      <section className="programmes-section">
        <Container>
          <div className="programmes-heading">
            <SectionHeading
              eyebrow="The FBN community"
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

      <section className="home-event">
        <div className="home-event-background" aria-hidden="true">
          <img src={eventPhoto?.src} alt="" loading="lazy" />
        </div>
        <Container className="home-event-layout">
          <div className="home-event-copy">
            <p className="section-eyebrow">Join the next gathering</p>
            <h2>Faith is better<br /><em>when shared.</em></h2>
            <p>FBN is gathering for a one-day crusade for footballers in Owerri. See the date, venue and contact details.</p>
            <Button to="/events" variant="outline-light">See event details</Button>
          </div>
          <EventSummary />
        </Container>
      </section>

      <section className="home-gallery">
        <Container>
          <div className="home-gallery-heading">
            <SectionHeading
              eyebrow="From the FBN photo collection"
              title={<>The game, through<br /><em>our own eyes.</em></>}
            />
            <Link className="simple-link" to="/gallery">Explore the gallery <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="home-gallery-preview">
            {[heroPhoto, communityPhoto, findPhoto('IMG-20261201-WA0025.jpg') ?? photos[12]].filter(Boolean).map((photo, index) => (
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
