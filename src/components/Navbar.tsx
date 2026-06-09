import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router'
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'SHOP', path: '/shop' },
  { label: 'COLLECTIONS', path: '/collections' },
  { label: 'ABOUT', path: '/about' },
  { label: 'JOURNAL', path: '/journal' },
  { label: 'CONTACT', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > window.innerHeight * 0.8)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isHome = location.pathname === '/'

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
        style={{
          height: '80px',
          background:
            scrolled || !isHome
              ? 'rgba(5,5,5,0.95)'
              : 'transparent',
          backdropFilter: scrolled || !isHome ? 'blur(8px)' : 'none',
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease',
        }}
      >
        <div className="mx-auto flex items-center justify-between h-full px-6 max-w-[1440px]">
          {/* Logo */}
          <Link
            to="/"
            className="font-sora text-[18px] font-bold uppercase tracking-[0.1em] text-[#f4f4f4] z-50"
          >
            MAISON
          </Link>

          {/* Center Nav Links - Desktop */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="group relative font-inter text-[14px] font-medium uppercase tracking-[0.05em] text-[#f4f4f4] transition-colors duration-300"
              >
                {link.label}
                <span className="absolute left-0 bottom-[-4px] h-[1px] w-0 bg-[#f4f4f4] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <button
              aria-label="Search"
              className="text-[#f4f4f4] hover:opacity-70 transition-opacity duration-300"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="text-[#f4f4f4] hover:opacity-70 transition-opacity duration-300 hidden sm:block"
            >
              <Heart size={20} strokeWidth={1.5} />
            </Link>
            <Link
              to="/cart"
              aria-label="Cart"
              className="text-[#f4f4f4] hover:opacity-70 transition-opacity duration-300"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
            </Link>

            {/* Mobile hamburger */}
            <button
              aria-label="Menu"
              className="md:hidden text-[#f4f4f4] z-50"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#050505] flex flex-col items-center justify-center gap-10 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-sora text-[32px] font-bold uppercase tracking-[0.02em] text-[#f4f4f4]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
