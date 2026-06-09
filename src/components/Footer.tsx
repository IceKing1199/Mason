import { Link } from 'react-router'

const shopLinks = [
  { label: 'New Arrivals', path: '/shop' },
  { label: 'Women', path: '/shop' },
  { label: 'Men', path: '/shop' },
  { label: 'Accessories', path: '/shop' },
  { label: 'Sale', path: '/shop' },
]

const companyLinks = [
  { label: 'About', path: '/about' },
  { label: 'Sustainability', path: '/about' },
  { label: 'Careers', path: '/about' },
  { label: 'Press', path: '/about' },
]

const customerLinks = [
  { label: 'Shipping', path: '/about' },
  { label: 'Returns', path: '/about' },
  { label: 'FAQ', path: '/about' },
  { label: 'Contact', path: '/about' },
  { label: 'Size Guide', path: '/about' },
]

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4c0 2.2-1.8 4-4 4" />
      <path d="M12 16l-1 6" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#f4f4f4]">
      <div className="max-w-[1440px] mx-auto px-6 pt-20 pb-10">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Column 1: Logo */}
          <div>
            <div className="font-sora text-[18px] font-bold uppercase tracking-[0.1em] mb-4">
              MAISON
            </div>
            <p className="font-inter text-[14px] leading-[1.6] text-[#777777]">
              Redefining contemporary fashion through bold silhouettes and uncompromising craft.
            </p>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#f4f4f4] mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-inter text-[14px] text-[#777777] hover:text-[#f4f4f4] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#f4f4f4] mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-inter text-[14px] text-[#777777] hover:text-[#f4f4f4] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Care */}
          <div>
            <h4 className="font-inter text-[13px] font-medium uppercase tracking-[0.08em] text-[#f4f4f4] mb-5">
              Customer Care
            </h4>
            <ul className="space-y-3">
              {customerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-inter text-[14px] text-[#777777] hover:text-[#f4f4f4] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#222222] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-[13px] text-[#777777]">
            &copy; {new Date().getFullYear()} MAISON. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[#777777]">
            <a href="#" className="hover:text-[#f4f4f4] transition-colors duration-300" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" className="hover:text-[#f4f4f4] transition-colors duration-300" aria-label="Pinterest">
              <PinterestIcon />
            </a>
            <a href="#" className="hover:text-[#f4f4f4] transition-colors duration-300" aria-label="TikTok">
              <TikTokIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
