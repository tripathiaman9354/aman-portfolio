import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { SOCIAL } from '../data/data'
import useFadeIn from '../hooks/useFadeIn'
import '../styles/Contact.css'

const LINKS = [
  { icon: '\u2709',  label: SOCIAL.email,                       href: `mailto:${SOCIAL.email}` },
  { icon: '\u2B21',  label: 'github.com/amantripathi',           href: SOCIAL.github },
  { icon: 'in', label: 'linkedin.com/in/amankumartripathi', href: SOCIAL.linkedin },
  { icon: '\u260E', label: SOCIAL.phone,                        href: `tel:${SOCIAL.phone}` },
]

const SERVICE_ID  = 'service_47skoiq'
const TEMPLATE_ID = 'template_b3oaabi'
const PUBLIC_KEY  = 'i2HnBykfH70hX3QEw'

function Contact() {
  const ref = useFadeIn()
  const [form, setForm]       = useState({ name: '', email: '', message: '' })
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all fields.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name:    form.name,
          email:   form.email,
          message: form.message,
          time:    new Date().toLocaleString(), 
        },
        PUBLIC_KEY
      )
      setSent(true)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact">
      <div className="section-wrapper fade-in" ref={ref}>
        <h2 className="section-title">Let&apos;s <span>Connect</span></h2>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-heading">Open to opportunities</h3>
            <p className="contact-body">
              Whether you&apos;re a recruiter, a fellow developer, or someone with an
              interesting project &mdash; my inbox is always open. Let&apos;s build something
              great together.
            </p>
            <div className="contact-links">
              {LINKS.map(l => (
                <a
                  key={l.label}
                  className="contact-link"
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  <span className="contact-link__icon">{l.icon}</span>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-box">
            {sent ? (
              <div className="form-success">
                <div className="success-icon">&#10003;</div>
                <p>Message sent successfully!</p>
                <p className="success-sub">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                {error && <p className="form-error">{error}</p>}

                <div className="form-group">
                  <label htmlFor="name">YOUR NAME</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handle}
                    placeholder="John Doe"
                    autoComplete="off"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">EMAIL ADDRESS</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handle}
                    placeholder="you@company.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">MESSAGE</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handle}
                    placeholder="Tell me about the opportunity..."
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary contact-submit"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message \u2192'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
