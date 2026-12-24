import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Brand } from './Brand.jsx'
import './SiteFooter.css'

const mobileBreakpoint = '(max-width: 560px)'

function isMobileViewport() {
  return typeof window !== 'undefined' && window.matchMedia(mobileBreakpoint).matches
}

export function SiteFooter() {
  const [isMobile, setIsMobile] = useState(isMobileViewport)
  const [openSections, setOpenSections] = useState(() => {
    const open = !isMobileViewport()
    return { explore: open, contact: open }
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(mobileBreakpoint)
    const handleViewportChange = (event) => {
      setIsMobile(event.matches)
      setOpenSections({ explore: !event.matches, contact: !event.matches })
    }

    mediaQuery.addEventListener('change', handleViewportChange)
    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [])

  function toggleSection(section) {
    setOpenSections((current) => ({ ...current, [section]: !current[section] }))
  }

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer-main">
          <div className="footer-about">
            <Link className="footer-brand" to="/" aria-label="FBNI home">
              <Brand />
            </Link>
            <p className="footer-motto">Bringing God&apos;s Spiritual Orderliness in the Beautiful Game.</p>
            <nav className="footer-social-links" aria-label="Social media">
              <a
                href="https://www.facebook.com/share/g/1EVtdLodcS/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                aria-label="FBNI on Facebook"
                title="Facebook"
              >
                <Icon name="facebook" size={18} />
              </a>
              <a
                href="https://youtube.com/@ukahndubuisi3482?si=lGUkINp4a9PlecBJ"
                target="_blank"
                rel="noreferrer"
                aria-label="FBNI on YouTube"
                title="YouTube"
              >
                <Icon name="youtube" size={18} />
              </a>
            </nav>
          </div>
          <section className="footer-section">
            <div className="footer-section-heading">
              <h2 className="footer-title">Explore</h2>
              <button
                className="footer-mobile-toggle"
                type="button"
                aria-expanded={openSections.explore}
                aria-controls="footer-explore-links"
                onClick={() => toggleSection('explore')}
              >
                Explore <span className="footer-disclosure-icon" aria-hidden="true" />
              </button>
            </div>
            <nav
              className="footer-nav-links"
              id="footer-explore-links"
              aria-label="Footer navigation"
              hidden={isMobile && !openSections.explore}
            >
              {navigation.map((item) => (
                <Link key={item.path} to={item.path}>{item.label}</Link>
              ))}
            </nav>
          </section>
          <section className="footer-section footer-contact">
            <div className="footer-section-heading">
              <h2 className="footer-title">Start a conversation</h2>
              <button
                className="footer-mobile-toggle"
                type="button"
                aria-expanded={openSections.contact}
                aria-controls="footer-contact-details"
                onClick={() => toggleSection('contact')}
              >
                Start a conversation <span className="footer-disclosure-icon" aria-hidden="true" />
              </button>
            </div>
            <div
              className="footer-contact-content"
              id="footer-contact-details"
              hidden={isMobile && !openSections.contact}
            >
              <p>Questions about our programmes or events? We&apos;d love to hear from you.</p>
              <a href="tel:+2347033049333"><Icon name="phone" size={16} />+234 703 304 9333</a>
              <a href="tel:+2348032593581"><Icon name="phone" size={16} />+234 803 259 3581</a>
              <a href="https://wa.me/2347033049333" target="_blank" rel="noreferrer">
                <Icon name="external" size={16} />Message us on WhatsApp
              </a>
            </div>
          </section>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Christian Footballers INT&apos;L Network is Incorporated</p>
          <Link className="footer-legal-link" to="/disclaimer">Website disclaimer</Link>
        </div>
      </Container>
    </footer>
  )
}
