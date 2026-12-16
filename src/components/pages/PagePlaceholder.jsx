import { Container } from '../ui/Container.jsx'
import { PageHeading } from '../ui/PageHeading.jsx'
import './PagePlaceholder.css'

export function PagePlaceholder({ title }) {
  return (
    <Container as="section" className="page-placeholder">
      <PageHeading eyebrow="FBNI">
        {title}
      </PageHeading>
      <p>Page structure is ready. We can add its content one section at a time.</p>
    </Container>
  )
}
