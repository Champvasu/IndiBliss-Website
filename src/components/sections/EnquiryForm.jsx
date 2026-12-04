import { useState } from 'react'
import { company } from '../../config/companyConfig'

const initialValues = { name: '', email: '', phone: '', type: '', subject: '', message: '' }
const types = ['General Enquiry', 'Product Enquiry', 'Distribution Enquiry', 'Retailer Enquiry', 'Business Partnership', 'Other']

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your full name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  const digits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) errors.phone = 'Enter your phone number.'
  else if (!/^[+\d\s().-]+$/.test(values.phone) || digits.length < 7 || digits.length > 15) errors.phone = 'Enter a valid phone number with 7 to 15 digits.'
  if (!types.includes(values.type)) errors.type = 'Select an enquiry type.'
  if (!values.message.trim()) errors.message = 'Enter your message.'
  return errors
}

export default function EnquiryForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [links, setLinks] = useState(null)

  function update(event) {
    const { name, value } = event.target
    setValues(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: undefined }))
    setLinks(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) { event.currentTarget.elements.namedItem(Object.keys(nextErrors)[0])?.focus(); return }
    const subject = values.subject.trim() || `Indie Bliss ${values.type}`
    const body = [`Indie Bliss enquiry`, `Name: ${values.name.trim()}`, `Email: ${values.email.trim()}`, `Phone: ${values.phone.trim()}`, `Enquiry type: ${values.type}`, ...(values.subject.trim() ? [`Subject: ${values.subject.trim()}`] : []), '', values.message.trim()].join('\n')
    const whatsapp = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`
    const email = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setLinks({ whatsapp, email })
    window.open(whatsapp, '_blank', 'noopener,noreferrer')
  }

  const fieldProps = name => ({ id: `enquiry-${name}`, name, value: values[name], onChange: update, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined })
  const error = name => errors[name] && <span className="form-error" id={`enquiry-${name}-error`}>{errors[name]}</span>
  return <section className="enquiry-section" aria-labelledby="enquiry-title"><div className="container enquiry-grid"><div><span className="eyebrow"><span /> CUSTOMER ENQUIRIES</span><h2 id="enquiry-title">Tell us what’s<br /><em>on your mind.</em></h2><p>Share your enquiry and continue in WhatsApp or your email application.</p><p className="enquiry-notice">Your message is not sent or stored by this website. You must review and send it in the app you choose.</p></div><form className="enquiry-form" noValidate onSubmit={handleSubmit}>
    <div className="form-row"><div className="form-field"><label htmlFor="enquiry-name">Full Name *</label><input {...fieldProps('name')} autoComplete="name" required maxLength={120} />{error('name')}</div><div className="form-field"><label htmlFor="enquiry-email">Email Address *</label><input {...fieldProps('email')} type="email" autoComplete="email" required maxLength={254} />{error('email')}</div></div>
    <div className="form-row"><div className="form-field"><label htmlFor="enquiry-phone">Phone Number *</label><input {...fieldProps('phone')} type="tel" autoComplete="tel" required maxLength={24} />{error('phone')}</div><div className="form-field"><label htmlFor="enquiry-type">Enquiry Type *</label><select {...fieldProps('type')} required><option value="">Select an enquiry type</option>{types.map(type => <option key={type} value={type}>{type}</option>)}</select>{error('type')}</div></div>
    <div className="form-field"><label htmlFor="enquiry-subject">Subject <span>(optional)</span></label><input {...fieldProps('subject')} maxLength={160} /></div>
    <div className="form-field"><label htmlFor="enquiry-message">Message *</label><textarea {...fieldProps('message')} required maxLength={3000} rows={5} />{error('message')}</div>
    <button className="button" type="submit">Continue to WhatsApp</button><p className="form-note">Fields marked * are required. WhatsApp opens with your message ready for review.</p><div className="form-status" role="status" aria-live="polite">{links && <><p>Your enquiry is ready. Review and send it in WhatsApp or your email application; it has not been sent by this website.</p><div className="enquiry-actions"><a className="text-link" href={links.whatsapp} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a><a className="text-link" href={links.email}>Open email instead</a></div></>}</div>
  </form></div></section>
}
