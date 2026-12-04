import { Droplets } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../../config/companyConfig'

export default function ProductCard({ product, enquiry = false }) {
  const message = encodeURIComponent(`Hello, I would like to enquire about Indie Bliss ${product.capacity} packaged drinking water.`)
  return <article className="product-card"><div className="product-visual">{product.image ? <img src={product.image} alt={`${product.name} bottle`} width="1200" height="800" loading="lazy" decoding="async" /> : <><Droplets aria-hidden="true" /><span>PRODUCT IMAGE TO BE ADDED</span></>}</div><div className="product-label"><div><span>INDIE BLISS</span><h3>{product.capacity}</h3></div></div><p className="product-name">{product.name}</p><p className="product-description">{product.description}</p>{enquiry ? <a className="button product-enquiry" href={`https://wa.me/${company.whatsapp}?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${product.name} on WhatsApp`}>Enquire on WhatsApp</a> : <Link className="text-link product-link" to="/products" aria-label={`View ${product.name} product`}>View product</Link>}</article>
}
