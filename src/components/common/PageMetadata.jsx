import { useEffect } from 'react'

export default function PageMetadata({ title, description }) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const previousTitle = document.title
    const previousDescription = meta?.getAttribute('content')
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const previousOgTitle = ogTitle?.getAttribute('content')
    const previousOgDescription = ogDescription?.getAttribute('content')
    document.title = title
    if (meta) meta.setAttribute('content', description)
    if (ogTitle) ogTitle.setAttribute('content', title)
    if (ogDescription) ogDescription.setAttribute('content', description)
    return () => {
      document.title = previousTitle
      if (meta && previousDescription != null) meta.setAttribute('content', previousDescription)
      if (ogTitle && previousOgTitle != null) ogTitle.setAttribute('content', previousOgTitle)
      if (ogDescription && previousOgDescription != null) ogDescription.setAttribute('content', previousOgDescription)
    }
  }, [title, description])
  return null
}
