import { useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { ArrowUp, MessageCircle, Phone, X } from 'lucide-react'
import { company } from '../../config/companyConfig'
export default function QuickActions() {
  const reduced = useReducedMotion()
  const [expanded, setExpanded] = useState(false)
  return <div className={`quick-actions ${expanded ? 'quick-actions--expanded' : ''}`} aria-label="Quick contact actions" onKeyDown={event => { if (event.key === 'Escape') setExpanded(false) }}><div className="quick-actions-list" id="quick-actions-list"><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp"><MessageCircle /></a><a href={`tel:${company.phoneLink}`} aria-label="Call ANA GLOBAL HYDRATION"><Phone /></a><button type="button" aria-label="Back to top" onClick={() => { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); setExpanded(false) }}><ArrowUp /></button></div><button className="quick-actions-toggle" type="button" aria-label={expanded ? 'Close quick actions' : 'Open quick actions'} aria-controls="quick-actions-list" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? <X /> : <MessageCircle />}</button></div>
}
