import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Brand from '../common/Brand'
import { navigation } from '../../config/navigation'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = event => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])
  const close = () => setOpen(false)
  return <header className="site-header"><div className="container header-inner">
    <Link to="/" aria-label="Indie Bliss home" onClick={close}><Brand /></Link>
    <nav id="navigation" aria-label="Main navigation" className={`navigation ${open ? 'navigation--open' : ''}`}>
      {navigation.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={close} className={item.path === '/contact' ? 'button button--outline' : undefined}>{item.label}</NavLink>)}
    </nav>
    <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>
}
