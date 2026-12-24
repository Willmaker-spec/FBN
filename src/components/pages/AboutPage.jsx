import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { SectionHeading } from '../ui/SectionHeading.jsx'
import { findPhoto } from '../../data/media.js'
import './AboutPage.css'

const storyPhoto = findPhoto('fbn-community-photo-012.webp')
const introPhoto = findPhoto('fbn-community-photo-003.webp')

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="The heart behind FBNI"
        title={<>Faith belongs in<br />the beautiful game.</>}
        copy="Christian Footballers International Network, Incorporated (FBNI) brings Christian faith, football and community together around purpose, character and soul-winning."
        image={introPhoto?.src}
      />
      <section className="about-story">
        <Container className="about-story-layout">
          <div className="about-story-copy">
            <p className="section-eyebrow">Our belief</p>
            <SectionHeading title="Good football is about more than the final score." />
            <p>It is also about the people who play, the values they carry and the choices they make when no one is watching. FBNI creates room for faith to be part of the football conversation.</p>
            <p>Our motto says it plainly: <strong>Bringing God&apos;s Spiritual Orderliness in the Beautiful Game.</strong></p>
          </div>
          <figure className="about-story-image">
            <img src={storyPhoto?.src} alt="Football community members meeting on a court" loading="lazy" />
            <figcaption>Faith, football and community.</figcaption>
          </figure>
        </Container>
      </section>
      <section className="values-section">
        <Container>
          <p className="section-eyebrow">What guides us</p>
          <div className="values-list">
            {['Faith', 'Character', 'Community', 'Football'].map((value, index) => (
              <div className="value-item" key={value}>
                <span>0{index + 1}</span><strong>{value}</strong>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default AboutPage
