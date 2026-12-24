import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { featuredEvent, isFeaturedEventPast } from '../../data/events.js'
import { findPhoto } from '../../data/media.js'
import './EventsPage.css'

const introPhoto = findPhoto('fbn-community-photo-100.webp')

function EventsPage() {
  const whatsappText = encodeURIComponent('Hello FBNI, I would like to know about upcoming events.')
  const isPast = isFeaturedEventPast()

  return (
    <>
      <PageIntro
        eyebrow="Gather with FBNI"
        title={<>A gathering for<br />footballers.</>}
        copy="Explore confirmed details for FBNI gatherings and make enquiry about future crusades, meetings and football community events."
        image={introPhoto?.src}
      />
      <section className="events-content">
        <Container className="event-detail-layout">
          <div className="event-detail-copy">
            <span className="event-status"><span /> {isPast ? 'Past gathering' : 'Upcoming gathering'}</span>
            <h2>{featuredEvent.title}</h2>
            <p className="event-theme"><strong>Theme</strong>{featuredEvent.theme}</p>
            <dl className="event-facts">
              <div><dt><Icon name="clock" size={17} /> Date & time</dt><dd>{featuredEvent.date}<br />{featuredEvent.time}</dd></div>
              <div><dt><Icon name="pin" size={17} /> Venue</dt><dd>{featuredEvent.venue}</dd></div>
              <div><dt><Icon name="phone" size={17} /> Enquiries</dt><dd>{featuredEvent.phoneNumbers.map((phone) => <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} key={phone}>{phone}</a>)}</dd></div>
            </dl>
            <a className="button button-green" href={`https://wa.me/2347033049333?text=${whatsappText}`} target="_blank" rel="noreferrer">
              Enquire about future events <Icon name="external" size={15} />
            </a>
          </div>
          <div className="event-side-card">
            <p className="side-card-kicker">Event date</p>
            <strong>10</strong>
            <span>DECEMBER 2026</span>
            <div className="side-card-rule" />
            <p>{featuredEvent.title}</p>
            <small>{featuredEvent.time} · {featuredEvent.venue}</small>
          </div>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default EventsPage
