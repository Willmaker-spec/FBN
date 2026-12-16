import { Link } from 'react-router-dom'
import { Icon } from './Icon.jsx'
import './Button.css'

export function Button({ to, href, variant = 'primary', icon = 'arrow', children, ...props }) {
  const className = `button button-${variant}`
  const content = <>{children}<Icon name={icon} size={16} /></>

  if (to) {
    return <Link className={className} to={to} {...props}>{content}</Link>
  }

  if (href) {
    return <a className={className} href={href} {...props}>{content}</a>
  }

  return <button className={className} type="button" {...props}>{content}</button>
}
