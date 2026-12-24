import { Link } from 'react-router-dom'
import { Container } from './Container.jsx'
import { Icon } from './Icon.jsx'
import './Callout.css'

export function Callout() {
  return (
    <section className="callout">
      <Container className="callout-inner">
        <div>
          <p className="callout-eyebrow">Faith on the field. Purpose beyond it.</p>
          <h2>There&apos;s a place for you in the FBNI community.</h2>
        </div>
        <Link className="callout-link" to="/contact">
          Start a conversation <Icon name="arrow" />
        </Link>
      </Container>
    </section>
  )
}
