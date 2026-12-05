import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Droplets, ShieldCheck, Waves } from 'lucide-react'
import { company } from '../config/companyConfig'
import PageMetadata from '../components/common/PageMetadata'
import { HeroBottle } from '../components/sections/BottleExperience'

function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: .5 }}>{children}</motion.div>
}

export default function Home() {
  return <main id="main" className="home-page">
    <PageMetadata title="IndiBliss | Packaged Drinking Water by ANA GLOBAL HYDRATION" description="Discover IndiBliss packaged drinking water by ANA GLOBAL HYDRATION, available in 250 ml, 500 ml, 1 litre and 2 litre bottles. Pure by Nature." />
    <section className="home-hero"><div className="container home-hero-grid"><Reveal className="home-hero-copy"><span className="eyebrow"><span /> PACKAGED DRINKING WATER</span><h1>PURE BY<br /><em>NATURE.</em></h1><p className="home-hero-tagline">{company.tagline}</p><p>IndiBliss is the packaged drinking water brand of ANA GLOBAL HYDRATION in Shamgarh, Mandsaur, Madhya Pradesh, with 250 ml, 500 ml, 1 litre and 2 litre bottles.</p><div className="hero-actions"><Link className="button" to="/products">Explore our packaged drinking water range</Link><Link className="text-link" to="/about">Learn about ANA GLOBAL HYDRATION</Link></div></Reveal><HeroBottle /></div></section>
    <div className="brand-marquee" aria-hidden="true"><div>PURE BY NATURE <span>•</span> DRINK PURE. LIVE BETTER. <span>•</span> IndiBliss <span>•</span> PURE BY NATURE <span>•</span> DRINK PURE. LIVE BETTER. <span>•</span> IndiBliss <span>•</span></div></div>
    <section className="section home-intro"><Reveal className="container intro-grid"><div><span className="eyebrow"><span /> A LITTLE MORE BLISS</span><h2>Freshness for<br /><em>everyday moments.</em></h2></div><div className="intro-copy"><p>Water is part of the rhythm of every day. IndiBliss brings together a fresh perspective and a focus on packaged drinking water.</p><p>Manufactured and marketed by ANA GLOBAL HYDRATION in Madhya Pradesh, IndiBliss is made to be part of the moments that matter.</p><Link className="text-link" to="/about">Get to know us</Link></div></Reveal></section>
    <section className="section"><div className="container"><Reveal className="section-heading"><div><span className="eyebrow"><span /> WHY IndiBliss</span><h2>Simple things.<br /><em>Thoughtfully considered.</em></h2></div><p>A brand built around an everyday essential.</p></Reveal><div className="home-values"><article><Droplets /><h3>Focused on water</h3><p>Packaged drinking water is at the heart of what we do.</p></article><article><ShieldCheck /><h3>Quality matters</h3><p>Care and quality guide our approach to the brand.</p></article><article><Waves /><h3>Made for your day</h3><p>A range of sizes for different everyday moments.</p></article></div></div></section>
    <section className="home-final-cta"><div className="container home-final-inner"><div><span className="eyebrow eyebrow--light"><span /> LET’S CONNECT</span><h2>Good conversations<br /><em>start here.</em></h2><p>For business enquiries, we’d be glad to hear from you.</p></div><div className="hero-actions"><Link className="button button--light" to="/contact">Contact us</Link><a className="home-whatsapp" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a></div></div></section>
  </main>
}
