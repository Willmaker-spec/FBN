import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import { Container } from '../ui/Container.jsx'
import { Brand } from './Brand.jsx'
import './SiteFooter.css'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="site-footer-inner">
        <Link className="footer-brand" to="/" aria-label="FBN home">
          <Brand />
        </Link>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.path} to={item.path}>{item.label}</Link>
          ))}
        </nav>
        <div className="footer-bottom">
          <p className="footer-motto">Bringing God&apos;s Spiritual Orderliness in the Beautiful Game.</p>
          <div className="footer-contact">
            <a href="tel:+2347033049333">+234 703 304 9333</a>
            <a href="tel:+2348032593581">+234 803 259 3581</a>
            <a href="https://wa.me/2347033049333" target="_blank" rel="noreferrer">WhatsApp FBN</a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
