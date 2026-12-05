import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageMetadata({ title, description }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const canonicalUrl = new URL(pathname, 'https://indibliss.onrender.com').href
    const setMeta = (selector, content) => {
      let element = document.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        const [attributeName, attributeValue] = selector.match(/\[([^=]+)=\"([^\"]+)\"\]/).slice(1)
        element.setAttribute(attributeName, attributeValue)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    document.title = title
    canonical.setAttribute('href', canonicalUrl)
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', canonicalUrl)
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)
  }, [pathname, title, description])
  return null
}
