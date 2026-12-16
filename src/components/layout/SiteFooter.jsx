import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Brand } from './Brand.jsx'
import './SiteFooter.css'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer-main">
          <div className="footer-about">
            <Link className="footer-brand" to="/" aria-label="FBN home">
              <Brand />
            </Link>
            <p className="footer-motto">Bringing God&apos;s Spiritual Orderliness in the Beautiful Game.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <h2 className="footer-title">Explore</h2>
            <div className="footer-nav-links">
              {navigation.map((item) => (
                <Link key={item.path} to={item.path}>{item.label}</Link>
              ))}
            </div>
          </nav>
          <div className="footer-contact">
            <h2 className="footer-title">Get in touch</h2>
            <p>Questions about our programmes or events? We&apos;d love to hear from you.</p>
            <a href="tel:+2347033049333"><Icon name="phone" size={16} />+234 703 304 9333</a>
            <a href="tel:+2348032593581"><Icon name="phone" size={16} />+234 803 259 3581</a>
            <a href="https://wa.me/2347033049333" target="_blank" rel="noreferrer">
              <Icon name="external" size={16} />Message us on WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Football Believers Network International</p>
        </div>
      </Container>
    </footer>
  )
}
