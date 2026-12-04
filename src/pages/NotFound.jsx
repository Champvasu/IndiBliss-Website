import { Link } from 'react-router-dom'
export default function NotFound() {
  return <main id="main" className="section container"><span className="eyebrow"><span /> 404</span><h1>Page not found</h1><p>The page you’re looking for isn’t here.</p><Link className="button" to="/">Return home</Link></main>
}
