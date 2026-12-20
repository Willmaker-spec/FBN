import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SiteFooter } from './SiteFooter.jsx'
import { SiteHeader } from './SiteHeader.jsx'
import './SiteLayout.css'

export function SiteLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="site-layout">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main className="site-main" id="main-content">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
