import { Link } from 'react-router-dom'
import Brand from '../common/Brand'
import { company } from '../../config/companyConfig'
import { navigation } from '../../config/navigation'

export default function Footer() {
  return <footer><div className="container footer-inner footer-expanded"><div><Link to="/" aria-label="Indie Bliss home"><Brand /></Link><p>{company.tagline}</p><p>{company.description}</p></div><div><h2 className="footer-heading">Quick links</h2><nav className="footer-links" aria-label="Footer navigation">{navigation.map(item => <Link key={item.path} to={item.path}>{item.label}</Link>)}</nav></div><div className="footer-contact"><h2 className="footer-heading">{company.name}</h2><p>{company.location}</p><a href={`mailto:${company.email}`}>{company.email}</a><a href={`tel:${company.phoneLink}`}>{company.phone}</a><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></div><p className="copyright">© {new Date().getFullYear()} {company.name}</p></div></footer>
}
