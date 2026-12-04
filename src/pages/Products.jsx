import ProductCard from '../components/cards/ProductCard'
import ContactBand from '../components/sections/ContactBand'
import { products } from '../data/products'
import PageMetadata from '../components/common/PageMetadata'
import { BottleComparator } from '../components/sections/BottleExperience'
import CapacityScale from '../components/sections/CapacityScale'

export default function Products() {
  return <main id="main" className="catalogue-page"><PageMetadata title="Products | IndiBliss" description="Explore the IndiBliss packaged drinking water range in 250 ml, 500 ml, 1 litre and 2 litre bottles." /><section className="about-hero"><div className="container"><span className="eyebrow eyebrow--light"><span /> OUR PRODUCTS</span><h1>IndiBliss.<br /><em>For every day.</em></h1><p>Packaged drinking water in four bottle sizes.</p></div></section><section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow"><span /> THE RANGE</span><h2>Find your <em>size.</em></h2></div><p>From smaller bottles for individual moments to larger sizes for sharing, explore the range that fits your day.</p></div><div className="product-grid">{products.map(product => <ProductCard key={product.capacity} product={product} enquiry />)}</div></div></section><BottleComparator /><CapacityScale /><ContactBand /></main>
}
