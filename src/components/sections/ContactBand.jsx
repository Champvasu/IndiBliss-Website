import { company } from '../../data/company'
import EnquiryForm from './EnquiryForm'
import { Link, useLocation } from 'react-router-dom'

export default function ContactBand() {
  const isContactPage = useLocation().pathname === '/contact'
  return <><section className="contact-band" id="contact"><div className="container contact-inner"><div><span className="eyebrow eyebrow--light"><span /> LET’S CONNECT</span><h2>Let’s start a<br /><em>conversation.</em></h2></div><div><p>For enquiries about {company.brand} and {company.name}, get in touch.</p>{isContactPage ? <div className="contact-links"><a href={`mailto:${company.email}`}>{company.email}</a>{company.phones.map(phone => <a key={phone.link} href={`tel:${phone.link}`}>{phone.label}</a>)}<a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></div> : <Link className="button button--light contact-page-link" to="/contact">Contact us</Link>}</div></div></section>{isContactPage && <EnquiryForm />}</>
}
