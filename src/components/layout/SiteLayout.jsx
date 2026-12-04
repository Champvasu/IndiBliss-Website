import Navbar from './Navbar'
import Footer from './Footer'
import QuickActions from './QuickActions'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export default function SiteLayout({ children }) {
  const { scrollYProgress } = useScroll()
  const spring = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: .001 })
  const reduced = useReducedMotion()
  return <><motion.div className="scroll-progress" style={{ scaleX: reduced ? scrollYProgress : spring }} aria-hidden="true" /><a className="skip-link" href="#main">Skip to content</a><Navbar />{children}<Footer /><QuickActions /></>
}
