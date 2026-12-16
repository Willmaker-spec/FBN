import { Container } from './Container.jsx'
import './PageIntro.css'

export function PageIntro({ eyebrow, title, copy, image, imageAlt = '' }) {
  return (
    <section className="page-intro">
      {image && (
        <div className="page-intro-image">
          <img src={image} alt={imageAlt} loading="eager" decoding="async" />
        </div>
      )}
      <div className="page-intro-shade" />
      <Container className="page-intro-content">
        <p className="page-intro-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {copy && <p className="page-intro-copy">{copy}</p>}
      </Container>
    </section>
  )
}
