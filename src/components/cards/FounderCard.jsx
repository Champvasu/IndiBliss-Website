import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function FounderCard({ founder }) {
  const [expanded, setExpanded] = useState(false)
  const reduced = useReducedMotion()
  return <motion.article className="founders-page-card" whileHover={reduced ? {} : { y: -4 }}><div className="founders-page-photo"><img src={founder.image} alt={founder.alt ?? `${founder.name}, Founder of IndiBliss`} style={{ objectPosition: founder.imagePosition }} loading="lazy" /></div><div className="founders-page-info"><span className="eyebrow"><span /> FOUNDER</span><h3>{founder.name}</h3><p>{founder.designation}</p><button className="founder-toggle" type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide profile' : 'View profile'}</button><AnimatePresence initial={false}>{expanded && <motion.div initial={reduced ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reduced ? {} : { opacity: 0, height: 0 }} className="founder-expanded"><p>{founder.name} is a Founder of ANA GLOBAL HYDRATION, the company behind IndiBliss.</p></motion.div>}</AnimatePresence></div></motion.article>
}
