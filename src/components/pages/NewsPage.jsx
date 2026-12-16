import { Link } from 'react-router-dom'
import { featuredEvent } from '../../data/events.js'
import { findPhoto } from '../../data/media.js'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import './NewsPage.css'

const updatePhoto = findPhoto('fbn-community-photo-105.webp')
const introPhoto = findPhoto('fbn-community-photo-037.webp')

function NewsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Notes from the FBNI community"
        title={<>A place for the<br />latest from FBNI.</>}
        copy="Event announcements and updates will be shared here as details are confirmed."
        image={introPhoto?.src}
      />
      <section className="news-content">
        <Container>
          <article className="news-feature">
            <div className="news-feature-image">
              <img src={updatePhoto?.src} alt="Members of the football community gathered at a futsal venue" loading="lazy" />
              <span>FBNI community</span>
            </div>
            <div className="news-feature-copy">
              <p className="news-date">Event details <span>·</span> December 2026</p>
              <h2>{featuredEvent.title} in Owerri</h2>
              <p>The one-day crusade for footballers was scheduled for {featuredEvent.date} at {featuredEvent.venue}, from {featuredEvent.time}.</p>
              <Link to="/events" className="simple-link">View event information <Icon name="arrow" size={16} /></Link>
            </div>
          </article>
          <p className="news-note">More updates will be added as FBNI programmes and events are confirmed.</p>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default NewsPage
