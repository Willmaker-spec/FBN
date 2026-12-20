import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout.jsx'
import { PagePlaceholder } from './components/pages/PagePlaceholder.jsx'
import './App.css'

const HomePage = lazy(() => import('./components/pages/HomePage.jsx'))
const AboutPage = lazy(() => import('./components/pages/AboutPage.jsx'))
const ProgrammesPage = lazy(() => import('./components/pages/ProgrammesPage.jsx'))
const SuperstarCampPage = lazy(() => import('./components/pages/SuperstarCampPage.jsx'))
const EventsPage = lazy(() => import('./components/pages/EventsPage.jsx'))
const GalleryPage = lazy(() => import('./components/pages/GalleryPage.jsx'))
const NewsPage = lazy(() => import('./components/pages/NewsPage.jsx'))
const ContactPage = lazy(() => import('./components/pages/ContactPage.jsx'))
const DisclaimerPage = lazy(() => import('./components/pages/DisclaimerPage.jsx'))

function App() {
  return (
    <Suspense fallback={<div className="route-loading" role="status">Loading FBNI…</div>}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="programmes" element={<ProgrammesPage />} />
          <Route path="superstar-camp" element={<SuperstarCampPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<PagePlaceholder title="Page not found" />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
