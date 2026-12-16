import { Link } from 'react-router-dom'
import { featuredEvent } from '../../data/events.js'
import { findPhoto } from '../../data/media.js'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import './NewsPage.css'

const updatePhoto = findPhoto('IMG-20261202-WA0040.jpg')
const introPhoto = findPhoto('IMG-20261201-WA0096.jpg')

function NewsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Notes from the FBN community"
        title={<>A place for the<br />latest from FBN.</>}
        copy="Event announcements and updates will be shared here as details are confirmed."
        image={introPhoto?.src}
      />
      <section className="news-content">
        <Container>
          <article className="news-feature">
            <div className="news-feature-image">
              <img src={updatePhoto?.src} alt="Members of the football community gathered at a futsal venue" loading="lazy" />
              <span>FBN community</span>
            </div>
            <div className="news-feature-copy">
              <p className="news-date">Event announcement <span>·</span> December 2026</p>
              <h2>{featuredEvent.title} announced for Owerri</h2>
              <p>Football Believers Network International will hold a one-day crusade for footballers on {featuredEvent.date} at {featuredEvent.venue}. The gathering is scheduled for {featuredEvent.time}.</p>
              <Link to="/events" className="simple-link">View event information <Icon name="arrow" size={16} /></Link>
            </div>
          </article>
          <p className="news-note">More updates will be added as FBN programmes and events are confirmed.</p>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default NewsPage
