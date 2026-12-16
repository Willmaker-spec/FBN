import { Outlet } from 'react-router-dom'
import { SiteFooter } from './SiteFooter.jsx'
import { SiteHeader } from './SiteHeader.jsx'
import './SiteLayout.css'

export function SiteLayout() {
  return (
    <div className="site-layout">
      <SiteHeader />
      <main className="site-main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
