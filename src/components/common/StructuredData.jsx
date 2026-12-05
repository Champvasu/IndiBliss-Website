import { company } from '../../config/companyConfig'

const siteUrl = 'https://indibliss.onrender.com/'

export default function StructuredData() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'IndiBliss',
      alternateName: 'IndiBliss by ANA GLOBAL HYDRATION',
      url: siteUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.brand,
      legalName: company.name,
      url: siteUrl,
      logo: `${siteUrl}indiblisslogo.png`,
      email: company.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Shamgarh',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
      contactPoint: company.phones.map(phone => ({
        '@type': 'ContactPoint',
        telephone: phone.link,
        contactType: 'customer service',
        areaServed: 'IN',
      })),
    },
  ]

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
