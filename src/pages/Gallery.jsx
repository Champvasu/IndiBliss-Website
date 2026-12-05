import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { products } from '../data/products'
import { company } from '../config/companyConfig'
import PageMetadata from '../components/common/PageMetadata'
import ContactBand from '../components/sections/ContactBand'
import { motion, useReducedMotion } from 'framer-motion'

const items = [
  ...products.map(product => ({ image: product.image, title: product.name, alt: `${product.name} packaged drinking water bottle`, category: 'Bottle Products' })),
  ...company.founders.filter(founder => founder.image).map(founder => ({ image: founder.image, title: founder.name, alt: founder.alt ?? `${founder.name}, Founder of IndiBliss`, category: 'Founders' })),
]
const categories = ['All', ...new Set(items.map(item => item.category))]

export default function Gallery() {
  const reduced = useReducedMotion()
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const filtered = useMemo(() => category === 'All' ? items : items.filter(item => item.category === category), [category])
  useEffect(() => { if (selected !== null && !dialog.current.open) dialog.current.showModal() }, [selected])
  const previous = () => setSelected(index => (index - 1 + filtered.length) % filtered.length)
  const next = () => setSelected(index => (index + 1) % filtered.length)
  const current = selected === null ? null : filtered[selected]
  return <main id="main"><PageMetadata title="Gallery | IndiBliss" description="Explore IndiBliss bottle photographs and meet the founders of ANA GLOBAL HYDRATION." /><section className="about-hero"><div className="container"><span className="eyebrow eyebrow--light"><span /> GALLERY</span><h1>A closer look at<br /><em>IndiBliss.</em></h1><p>Explore our bottle collection and the people behind the brand.</p></div></section><section className="section"><div className="container"><span className="eyebrow"><span /> IMAGE GALLERY</span><h2>IndiBliss, <em>in focus.</em></h2><div className="gallery-filters" role="group" aria-label="Filter gallery by category">{categories.map(name => <button type="button" key={name} className={category === name ? 'gallery-filter active' : 'gallery-filter'} aria-pressed={category === name} onClick={() => { setCategory(name); setSelected(null) }}>{name}</button>)}</div><div className="gallery-grid">{filtered.map((item, index) => <motion.button layout={!reduced} initial={reduced ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} className="gallery-item" key={item.title} type="button" onClick={() => setSelected(index)} aria-label={`View ${item.title} image`}><img src={item.image} alt={item.alt} loading="lazy" onError={event => { event.currentTarget.hidden = true }} /><span>{item.title}</span></motion.button>)}</div></div></section><dialog ref={dialog} className="gallery-dialog" onClose={() => setSelected(null)} onKeyDown={event => { if (event.key === 'ArrowLeft') { event.preventDefault(); previous() } if (event.key === 'ArrowRight') { event.preventDefault(); next() } }} aria-label={current ? `${current.title} image preview` : 'Image preview'}><button className="gallery-close" type="button" aria-label="Close image preview" onClick={() => dialog.current.close()}><X /></button>{current && <><div className="gallery-dialog-content"><button type="button" className="gallery-arrow" onClick={previous} aria-label="Previous image"><ChevronLeft /></button><motion.img key={current.title} initial={reduced ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} src={current.image} alt={current.alt} /><button type="button" className="gallery-arrow" onClick={next} aria-label="Next image"><ChevronRight /></button></div><p aria-live="polite">{current.title} · {selected + 1} / {filtered.length}</p></>}</dialog><ContactBand /></main>
}
