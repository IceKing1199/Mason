import { useState } from 'react'
import { MapPin, Phone, Clock, Send } from 'lucide-react'

const storeLocations = [
  {
    city: 'New York',
    address: '575 Broadway, SoHo, NY 10012',
    phone: '+1 (212) 555-0147',
    hours: 'Mon–Sat: 10am–8pm, Sun: 11am–7pm',
  },
  {
    city: 'Paris',
    address: '38 Rue du Faubourg Saint-Honoré',
    phone: '+33 1 42 66 00 00',
    hours: 'Mon–Sat: 10am–7pm, Sun: Closed',
  },
  {
    city: 'Milan',
    address: 'Via Monte Napoleone, 8',
    phone: '+39 02 7600 0000',
    hours: 'Mon–Sat: 10am–7:30pm, Sun: 11am–7pm',
  },
  {
    city: 'Tokyo',
    address: '5-2-1 Ginza, Chuo City',
    phone: '+81 3-5555-0147',
    hours: 'Mon–Sun: 11am–8pm',
  },
]

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4c0 2.2-1.8 4-4 4" />
      <path d="M12 16l-1 6" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', email: '', subject: 'General', message: '' })
    }, 3000)
  }

  return (
    <div className="min-h-[100dvh] pt-[80px] bg-[var(--bg-primary)]">
      {/* Header */}
      <section className="bg-[#0a0a0a] py-20 px-6">
        <div className="max-w-[1440px] mx-auto text-center">
          <h1 className="font-sora text-[clamp(36px,5vw,56px)] font-bold uppercase tracking-[-0.02em] text-white mb-4">
            GET IN TOUCH
          </h1>
          <p className="font-inter text-[15px] text-white/60 max-w-[500px] mx-auto">
            We&apos;d love to hear from you. Whether you have a question about our collections,
            stores, or anything else — our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-16 lg:py-20 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="font-sora text-[20px] font-bold text-[var(--text-primary)] mb-6 uppercase tracking-[0.05em]">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-inter text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full font-inter text-[14px] text-[var(--text-primary)] bg-white border border-[var(--border-light)] rounded-sm px-4 py-3 outline-none transition-colors duration-200 focus:border-[var(--text-primary)]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block font-inter text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full font-inter text-[14px] text-[var(--text-primary)] bg-white border border-[var(--border-light)] rounded-sm px-4 py-3 outline-none transition-colors duration-200 focus:border-[var(--text-primary)]"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block font-inter text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full font-inter text-[14px] text-[var(--text-primary)] bg-white border border-[var(--border-light)] rounded-sm px-4 py-3 outline-none transition-colors duration-200 focus:border-[var(--text-primary)] appearance-none cursor-pointer"
                  >
                    <option value="General">General Inquiry</option>
                    <option value="Sales">Sales</option>
                    <option value="Press">Press</option>
                    <option value="Careers">Careers</option>
                  </select>
                </div>

                <div>
                  <label className="block font-inter text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)] mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full font-inter text-[14px] text-[var(--text-primary)] bg-white border border-[var(--border-light)] rounded-sm px-4 py-3 outline-none transition-colors duration-200 focus:border-[var(--text-primary)] resize-none"
                    placeholder="Tell us what's on your mind..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={
                    'flex items-center justify-center gap-2 w-full font-inter text-[14px] font-medium uppercase tracking-[0.05em] py-4 rounded-sm transition-all duration-300 ' +
                    (submitted
                      ? 'bg-green-600 text-white'
                      : 'bg-[var(--text-primary)] text-[var(--text-inverse)] hover:bg-[#333]')
                  }
                >
                  {submitted ? (
                    <>Message Sent</>
                  ) : (
                    <>
                      <Send size={14} strokeWidth={1.5} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-sora text-[20px] font-bold text-[var(--text-primary)] mb-6 uppercase tracking-[0.05em]">
                Customer Care
              </h2>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <Phone size={16} strokeWidth={1.5} className="text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <h4 className="font-sora text-[14px] font-semibold text-[var(--text-primary)] mb-1">
                      Phone
                    </h4>
                    <p className="font-inter text-[14px] text-[var(--text-muted)]">
                      +1 (800) 555-MAISON
                    </p>
                    <p className="font-inter text-[12px] text-[var(--text-muted)]">
                      Mon–Fri: 9am–6pm EST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <Send size={16} strokeWidth={1.5} className="text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <h4 className="font-sora text-[14px] font-semibold text-[var(--text-primary)] mb-1">
                      Email
                    </h4>
                    <p className="font-inter text-[14px] text-[var(--text-muted)]">
                      care@maison.com
                    </p>
                    <p className="font-inter text-[12px] text-[var(--text-muted)]">
                      We reply within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <Clock size={16} strokeWidth={1.5} className="text-[var(--text-primary)]" />
                  </div>
                  <div>
                    <h4 className="font-sora text-[14px] font-semibold text-[var(--text-primary)] mb-1">
                      Response Time
                    </h4>
                    <p className="font-inter text-[14px] text-[var(--text-muted)]">
                      Within 24 hours on business days
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <h3 className="font-sora text-[14px] font-bold text-[var(--text-primary)] mb-4 uppercase tracking-[0.08em]">
                Follow Us
              </h3>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-all duration-300 border border-[var(--border-light)]"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-all duration-300 border border-[var(--border-light)]"
                  aria-label="Pinterest"
                >
                  <PinterestIcon />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-all duration-300 border border-[var(--border-light)]"
                  aria-label="TikTok"
                >
                  <TikTokIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Locations */}
      <section className="bg-white py-16 lg:py-20 px-6">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="font-sora text-[24px] font-bold text-[var(--text-primary)] mb-10 uppercase tracking-[0.05em] text-center">
            Flagship Stores
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {storeLocations.map((store) => (
              <div
                key={store.city}
                className="bg-[var(--bg-primary)] rounded-lg p-6 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={16} strokeWidth={1.5} className="text-[var(--maison-accent)]" />
                  <h3 className="font-sora text-[16px] font-bold text-[var(--text-primary)]">
                    {store.city}
                  </h3>
                </div>
                <div className="space-y-2 font-inter text-[13px] text-[var(--text-muted)] leading-[1.6]">
                  <p>{store.address}</p>
                  <p>{store.phone}</p>
                  <p>{store.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#0a0a0a] py-16 px-6">
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="font-sora text-[clamp(24px,3vw,36px)] font-bold text-white mb-4">
            Join the MAISON World
          </h2>
          <p className="font-inter text-[14px] text-white/60 mb-8 max-w-[440px] mx-auto">
            Be the first to know about new collections, exclusive events, and special offers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-[480px] mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 font-inter text-[14px] text-[var(--text-primary)] bg-white border-0 rounded-sm px-4 py-3 outline-none"
            />
            <button className="w-full sm:w-auto font-inter text-[13px] font-medium uppercase tracking-[0.05em] bg-[var(--maison-accent)] text-white px-6 py-3 rounded-sm hover:bg-[#c23530] transition-colors duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
