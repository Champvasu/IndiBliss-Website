import { Link } from 'react-router-dom'
import ContactBand from '../components/sections/ContactBand'
import PageMetadata from '../components/common/PageMetadata'
import { company } from '../config/companyConfig'
import FounderCard from '../components/cards/FounderCard'

export default function Founders() {
  return <main id="main"><PageMetadata title="Our Founders | Indie Bliss" description="Meet Animesh Farkiya and Aman Mandliya, the founders of ANA GLOBAL HYDRATION and the Indie Bliss brand." /><section className="about-hero"><div className="container"><span className="eyebrow eyebrow--light"><span /> OUR FOUNDERS</span><h1>The people behind<br /><em>Indie Bliss.</em></h1><p>Meet the founders of ANA GLOBAL HYDRATION.</p></div></section><section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow"><span /> OUR FOUNDERS</span><h2>A shared commitment<br /><em>to Indie Bliss.</em></h2></div><p>Animesh Farkiya and Aman Mandliya are the founders behind ANA GLOBAL HYDRATION and its Indie Bliss brand.</p></div><div className="founder-grid founders-page-grid">{company.founders.map(founder => <FounderCard founder={founder} key={founder.name} />)}</div><Link className="text-link" to="/about">About ANA GLOBAL HYDRATION</Link></div></section><ContactBand /></main>
}
