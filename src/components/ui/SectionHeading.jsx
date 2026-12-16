import './SectionHeading.css'

export function SectionHeading({ eyebrow, title, copy, align = 'left' }) {
  return (
    <header className={`section-heading section-heading-${align}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </header>
  )
}
