import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Products from '../pages/Products'
import Founders from '../pages/Founders'
import Manufacturing from '../pages/Manufacturing'
import Quality from '../pages/Quality'
import Gallery from '../pages/Gallery'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

export default function AppRoutes() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/products" element={<Products />} /><Route path="/founders" element={<Founders />} /><Route path="/manufacturing" element={<Manufacturing />} /><Route path="/quality" element={<Quality />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes>
}
