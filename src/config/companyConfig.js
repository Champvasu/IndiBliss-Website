import { products } from '../data/products'
import animeshPhoto from '../assets/founders/animesh-farkiya.jpeg'
import amanPhoto from '../assets/founders/aman-mandliya.jpeg'

export const company = {
  brand: 'IndiBliss', name: 'ANA GLOBAL HYDRATION', tagline: 'Drink Pure... Live Better...', headline: 'PURE BY NATURE',
  description: 'Packaged drinking water manufactured and marketed by ANA GLOBAL HYDRATION.',
  constitution: 'Partnership', industry: 'Packaged Drinking Water', location: 'Shamgarh, Mandsaur, Madhya Pradesh, India',
  email: 'anaglobalhydration@gmail.com', phone: '+91 8458894162', phoneLink: '+918458894162', whatsapp: '918458894162',
  phones: [
    { label: '+91 8458894162', link: '+918458894162' },
    { label: '+91 77460 75328', link: '+917746075328' },
  ],
  mapsUrl: 'https://maps.app.goo.gl/fsCBg83sZw4bnFBr9?g_st=iw',
  mission: '[Company mission to be provided.]', vision: '[Company vision to be provided.]', values: '[Company values to be provided.]',
  manufacturing: '[Manufacturing process and facility details to be provided.]', quality: '[Quality practices and certification details to be provided.]',
  founders: [
    { name: 'Animesh Farkiya', designation: 'Founder', image: animeshPhoto, alt: 'Animesh Farkiya – Founder of IndiBliss', imagePosition: '58% 25%', description: '[Biography to be provided.]', education: '[Educational background to be provided.]', experience: '[Experience and responsibilities to be provided.]', vision: '[Personal vision to be provided.]' },
    { name: 'Aman Mandliya', designation: 'Founder', image: amanPhoto, imagePosition: 'center 28%', description: '[Biography to be provided.]', education: '[Educational background to be provided.]', experience: '[Experience and responsibilities to be provided.]', vision: '[Personal vision to be provided.]' },
  ],
  locations: [
    { name: 'Unit 1', address: '26, Gram Baradiya Puna, Shamgarh, Mandsaur, Madhya Pradesh – 458883.' },
    { name: 'Unit 2', address: 'Garoth Road, Shamgarh, Mandsaur, Madhya Pradesh – 458883.' },
  ],
  products,
}
