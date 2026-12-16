import './PageHeading.css'

export function PageHeading({ eyebrow, children }) {
  return (
    <header className="page-heading">
      {eyebrow && <p className="page-heading-eyebrow">{eyebrow}</p>}
      <h1>{children}</h1>
    </header>
  )
}
