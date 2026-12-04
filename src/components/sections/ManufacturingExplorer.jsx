import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const topics = [
  ['Overview', 'ANA GLOBAL HYDRATION has two business locations in Shamgarh, Mandsaur.'],
  ['Facilities', 'Facility photographs and verified details can be added when supplied.'],
  ['Water treatment', 'Treatment methods and equipment remain subject to company confirmation.'],
  ['Bottling', 'Specific bottling operations and equipment remain subject to company confirmation.'],
  ['Quality', 'See our quality page for recorded registration and licence information.'],
  ['Distribution', 'Storage and distribution details remain subject to company confirmation.'],
]
export default function ManufacturingExplorer() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  return <section className="section"><div className="container"><span className="eyebrow"><span /> EXPLORE OUR OPERATIONS</span><h2>Getting to know <em>our work.</em></h2><div className="station-layout"><div className="station-list" role="group" aria-label="Manufacturing topics">{topics.map(([title], i) => <button key={title} type="button" aria-pressed={active === i} className={active === i ? 'station selected' : 'station'} onClick={() => setActive(i)}><span>{String(i + 1).padStart(2, '0')}</span>{title}</button>)}</div><AnimatePresence mode="wait"><motion.div className="station-detail" key={active} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? {} : { opacity: 0 }}><span className="eyebrow"><span /> MANUFACTURING</span><h3>{topics[active][0]}</h3><p>{topics[active][1]}</p></motion.div></AnimatePresence></div></div></section>
}
