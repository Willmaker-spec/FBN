import { Link } from 'react-router-dom'
import { featuredEvent, isFeaturedEventPast } from '../../data/events.js'
import { Icon } from '../ui/Icon.jsx'
import './EventSummary.css'

export function EventSummary() {
  const isPast = isFeaturedEventPast()

  return (
    <article className="event-summary">
      <div className="event-date">
        <span>DEC</span>
        <strong>10</strong>
        <span>2026</span>
      </div>
      <div className="event-summary-copy">
        <p className="event-summary-kicker">{isPast ? 'Past gathering' : 'Upcoming gathering'}</p>
        <h3>{featuredEvent.title}</h3>
        <p>{featuredEvent.venue} <span>·</span> {featuredEvent.time}</p>
      </div>
      <Link to="/events" className="event-summary-link">
        Event details <Icon name="arrow" size={15} />
      </Link>
    </article>
  )
}
