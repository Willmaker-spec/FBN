import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navigation } from '../../data/navigation.js'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Brand } from './Brand.jsx'
import './SiteHeader.css'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="site-header">
      <Container className="site-header-inner">
        <NavLink className="brand-link" to="/" aria-label="FBNI home" onClick={() => setMenuOpen(false)}>
          <Brand />
        </NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
        </button>
        <nav
          className={`site-nav${menuOpen ? ' site-nav-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              end={item.path === '/'}
              key={item.path}
              to={item.path}
              className={({ isActive }) => [
                'site-nav-link',
                item.path === '/contact' && 'site-nav-contact',
                isActive && 'is-active',
              ].filter(Boolean).join(' ')}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mobile-social-links" aria-label="Social media">
            <a
              href="https://www.facebook.com/share/g/1EVtdLodcS/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
              aria-label="FBNI on Facebook"
              title="Facebook"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="facebook" size={18} />
            </a>
            <a
              href="https://youtube.com/@ukahndubuisi3482?si=lGUkINp4a9PlecBJ"
              target="_blank"
              rel="noreferrer"
              aria-label="FBNI on YouTube"
              title="YouTube"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="youtube" size={18} />
            </a>
          </div>
        </nav>
      </Container>
    </header>
  )
}
