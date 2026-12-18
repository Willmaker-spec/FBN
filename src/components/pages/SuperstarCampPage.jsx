import { Link } from 'react-router-dom'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { findPhoto } from '../../data/media.js'
import './SuperstarCampPage.css'

const campPhoto = findPhoto('fbn-community-photo-013.webp')
const introPhoto = findPhoto('fbn-community-photo-032.webp')

function SuperstarCampPage() {
  return (
    <>
      <PageIntro
        eyebrow="An FBNI programme"
        title={<>The game is just<br />the beginning.</>}
        copy="Superstar Camp is an FBNI initiative centred on young people and football. Get in touch for details about upcoming activities."
        image={introPhoto?.src}
      />
      <section className="camp-feature">
        <div className="camp-image">
          <img src={campPhoto?.src} alt="A coach leads young footballers through a training session on the pitch" />
        </div>
        <Container className="camp-copy-wrap">
          <div className="camp-copy">
            <p className="section-eyebrow">Superstar Camp</p>
            <h2>Room to play.<br /><em>Room to grow.</em></h2>
            <p>Superstar Camp brings young people and football together. Dates, venue and registration information will be shared when confirmed by FBNI.</p>
            <Link className="camp-contact-link" to="/contact">Ask about Superstar Camp <span aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>
      <section className="camp-values">
        <Container>
          <p className="section-eyebrow">At the heart of camp</p>
          <div className="camp-value-list">
            {['The game', 'Faith & fellowship', 'Positive values'].map((item, index) => (
              <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>
            ))}
          </div>
          <p className="camp-note">Camp details are not yet published. Please contact FBNI for the latest information.</p>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default SuperstarCampPage
