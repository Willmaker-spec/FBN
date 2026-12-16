import { Link } from 'react-router-dom'
import { Icon } from './Icon.jsx'
import './ProgramCard.css'

export function ProgramCard({ number, title, description, path, image }) {
  return (
    <Link className="program-card" to={path}>
      {image && <img className="program-card-image" src={image} alt="" loading="lazy" />}
      <span className="program-number">{number}</span>
      <span className="program-card-title">{title}</span>
      <span className="program-card-copy">{description}</span>
      <span className="program-card-link">Explore <Icon name="arrow" size={16} /></span>
    </Link>
  )
}
