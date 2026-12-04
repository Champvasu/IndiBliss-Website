import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { products } from '../../data/products'

export function HeroBottle() {
  const [index, setIndex] = useState(2)
  const [splash, setSplash] = useState(0)
  const reduced = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const rotateX = useTransform(y, [-150, 150], [8, -8]), rotateY = useTransform(x, [-150, 150], [-10, 10])
  function move(event) { if (reduced || event.pointerType !== 'mouse') return; const rect = event.currentTarget.getBoundingClientRect(); x.set(event.clientX - rect.left - rect.width / 2); y.set(event.clientY - rect.top - rect.height / 2) }
  return <div className="interactive-hero"><motion.div className="bottle-stage" onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY }}><AnimatePresence mode="wait"><motion.img key={products[index].capacity} src={products[index].image} alt={`${products[index].name} packaged drinking water bottle`} initial={reduced ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={reduced ? {} : { opacity: 0 }} transition={{ duration: .35 }} fetchPriority="high" /></AnimatePresence>{!reduced && splash > 0 && Array.from({ length: 8 }, (_, i) => <motion.span aria-hidden="true" className="splash-dot" key={`${splash}-${i}`} initial={{ x: 0, y: 0, opacity: .8, scale: 1 }} animate={{ x: Math.cos(i * Math.PI / 4) * 70, y: Math.sin(i * Math.PI / 4) * 70, opacity: 0, scale: .3 }} transition={{ duration: .7 }} />)}</motion.div><div className="bottle-picker" role="group" aria-label="Select bottle size">{products.map((product, i) => <button type="button" key={product.capacity} aria-pressed={index === i} className={index === i ? 'selected' : ''} onClick={() => { setIndex(i); setSplash(value => value + 1) }}>{product.capacity}</button>)}</div></div>
}

export function BottleComparator() {
  const [index, setIndex] = useState(2)
  const [inspect, setInspect] = useState(false)
  const reduced = useReducedMotion()
  const product = products[index]
  return <section className="section water-section"><div className="container comparison-grid"><div><span className="eyebrow"><span /> EXPLORE THE RANGE</span><h2>Find the right<br /><em>size for your day.</em></h2><p className="home-section-copy">Choose a bottle to explore its capacity and packaging. Images are illustrative, not shown to scale.</p><label htmlFor="bottle-comparison">Bottle size: <strong>{product.capacity}</strong></label><input id="bottle-comparison" className="comparison-slider" type="range" min="0" max="3" value={index} aria-valuetext={product.capacity} onChange={event => setIndex(Number(event.target.value))} /><div className="comparison-labels" aria-hidden="true">{products.map(item => <span key={item.capacity}>{item.capacity}</span>)}</div><button className="button button--outline" type="button" aria-expanded={inspect} onClick={() => setInspect(value => !value)}>{inspect ? 'Hide label details' : 'Explore label details'}</button></div><div className="comparison-visual"><motion.div key={product.capacity} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><img src={product.image} alt={`${product.name} bottle and label`} /></motion.div><AnimatePresence>{inspect && <motion.div className="label-callout" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><strong>IndiBliss™</strong><span>Brand name, water waves, mountain artwork and {product.capacity} label</span></motion.div>}</AnimatePresence><svg className="comparison-wave" viewBox="0 0 160 28" aria-hidden="true"><motion.path fill="#2588b7" opacity=".3" animate={reduced ? {} : { d: ['M0 12 Q40 2 80 12 T160 12 V28 H0Z','M0 12 Q40 22 80 12 T160 12 V28 H0Z','M0 12 Q40 2 80 12 T160 12 V28 H0Z'] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} d="M0 12 Q40 2 80 12 T160 12 V28 H0Z" /></svg></div></div></section>
}
