import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import AppRoutes from './routes/AppRoutes'
import StructuredData from './components/common/StructuredData'

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return <><StructuredData /><SiteLayout><AppRoutes /></SiteLayout></>
}
