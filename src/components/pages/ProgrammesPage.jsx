import { Link } from 'react-router-dom'
import { programmes } from '../../data/programmes.js'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { ProgramCard } from '../ui/ProgramCard.jsx'
import { findPhoto } from '../../data/media.js'
import './ProgrammesPage.css'

const introPhoto = findPhoto('fbn-community-photo-103.webp')

function ProgrammesPage() {
  return (
    <>
      <PageIntro
        eyebrow="What brings us together"
        title={<>Faith, football<br />and a shared purpose.</>}
        copy="FBNI programme areas create meaningful spaces for footballers, families and communities to grow in faith, character and connection."
        image={introPhoto?.src}
      />
      <section className="programmes-page-content">
        <Container>
          <div className="programme-page-intro">
            <p className="section-eyebrow">Our focus</p>
            <p>FBNI activities bring Christian faith into the football community. Reach out to learn more about current activities and upcoming dates.</p>
          </div>
          <div className="programmes-grid">
            {programmes.map((programme) => (
              <ProgramCard
                key={programme.number}
                {...programme}
                image={findPhoto(programme.imageName)?.src}
              />
            ))}
          </div>
          <div className="programme-followup">
            <span>Want to know what is happening next?</span>
            <Link to="/contact">Talk to the FBNI team <span aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default ProgrammesPage
