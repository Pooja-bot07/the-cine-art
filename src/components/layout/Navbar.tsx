
import { useState } from 'react'
import { Link } from 'react-router-dom'


const InstagramIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="url(#tca-instagram-gradient)"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="block"
    style={{ width: size, height: size, minWidth: size, minHeight: size }}
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient
        id="tca-instagram-gradient"
        x1="0%"
        y1="100%"
        x2="100%"
        y2="0%"
      >
        <stop offset="0%" stopColor="#FEDA75" />
        <stop offset="30%" stopColor="#FA7E1E" />
        <stop offset="60%" stopColor="#D62976" />
        <stop offset="85%" stopColor="#962FBF" />
        <stop offset="100%" stopColor="#4F5BD5" />
      </linearGradient>
    </defs>

    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle
      cx="17.5"
      cy="6.5"
      r="1"
      fill="#D62976"
      stroke="none"
    />
  </svg>
)


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Left side: Home, About, Portfolio
  const leftLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Portfolio', href: '/portfolio' },
  ]

  // Right side: Films, Testimonials, Contact
  const rightLinks = [
    { label: 'Films', href: '/films' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Contact', href: '/contact' },
  ]

  const instagramUrl = 'https://www.instagram.com/thecine_art_/'

  const renderNavLink = (
    link: { label: string; href: string },
    mobile = false,
    index = 0,
  ) => {
    const className = mobile
      ? "font-['Raleway'] text-lg font-medium uppercase tracking-[0.16em] transition-all duration-300 hover:translate-x-2 hover:opacity-60"
      : 'whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-[#F5F2ED] transition-opacity duration-300 hover:opacity-60'

    const style = mobile
      ? { transitionDelay: `${index * 80}ms` }
      : undefined

    if (link.href.startsWith('/')) {
      return (
        <Link
          key={link.label}
          to={link.href}
          onClick={() => setMenuOpen(false)}
          className={className}
          style={style}
          tabIndex={mobile && !menuOpen ? -1 : undefined}
        >
          {link.label}
        </Link>
      )
    }

    return (
      <a
        key={link.label}
        href={link.href}
        onClick={() => setMenuOpen(false)}
        className={className}
        style={style}
        tabIndex={mobile && !menuOpen ? -1 : undefined}
      >
        {link.label}
      </a>
    )
  }

  return (
    <>
      {/* Main Navbar */}
      <header className="absolute top-0 left-0 z-50 w-full bg-transparent px-5 py-3 md:px-10 md:py-4">
        <nav
          aria-label="Main navigation"
          className="mx-auto grid max-w-7xl grid-cols-3 items-center"
        >
          {/* Left Navigation - Desktop */}
          <div className="hidden items-center gap-7 md:flex">
            {leftLinks.map((link, index) =>
              renderNavLink(link, false, index),
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-12 w-12 items-center justify-start text-[#F5F2ED] md:hidden"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M4 9H32M4 18H32M4 27H32"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Center Logo */}
          <Link
            to="/"
            aria-label="TCA - The Cine Art home"
            className="flex justify-center"
          >
            <img
              id="navbar-logo"
              src={`${import.meta.env.BASE_URL}tca-logo.jpg`}
              alt="TCA - The Cine Art"
              decoding="async"
              fetchPriority="high"
              className="h-34 w-34 object-contain opacity-0 md:h-38 md:w-38"
            />
          </Link>

          {/* Right Navigation - Desktop */}
          <div className="hidden items-center justify-end gap-7 md:flex">
            {rightLinks.map((link, index) =>
              renderNavLink(link, false, index),
            )}
          </div>

          {/* Mobile Get In Touch Button */}
          <Link
            to="/contact"
            aria-label="Enquire or contact The Cine Art"
            className="flex h-[34px] w-[76px] shrink-0 items-center justify-center justify-self-end whitespace-nowrap rounded-sm border border-[#F5F2ED] bg-transparent px-0 text-[9px] font-semibold tracking-[0.03em] text-[#F5F2ED] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#F5F2ED] hover:text-[#182219] hover:shadow-[0_4px_15px_rgba(0,0,0,0.15)] active:translate-y-0 md:hidden"
          >
            ENQUIRE
          </Link>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu */}
      <div
        id="mobile-navigation"
className={`fixed inset-0 z-[100] flex flex-col bg-[#182219] px-8 py-8 text-[#F5F2ED] transition-transform duration-500 md:hidden ${          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {/* Logo and Close Button */}
        <div className="flex items-start justify-between">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-label="The Cine Art home"
            tabIndex={menuOpen ? undefined : -1}
          >
            <img
              src={`${import.meta.env.BASE_URL}tca-logo.jpg`}
              alt="TCA - The Cine Art"
              loading="lazy"
              decoding="async"
              className="h-36 w-36 object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="mt-2 text-3xl leading-none"
            tabIndex={menuOpen ? undefined : -1}
          >
           <svg
  width="26"
  height="26"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.5"
  strokeLinecap="round"
  aria-hidden="true"
>
  <path d="M18 6L6 18M6 6l12 12" />
</svg>
          </button>
        </div>

        {/* Navigation Links - Same Requested Order */}
        <nav aria-label="Mobile navigation" className="mt-10 flex flex-col gap-6">
          {[...leftLinks, ...rightLinks].map((link, index) =>
            renderNavLink(link, true, index),
          )}
        </nav>

        {/* Bottom Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-white/20 pt-6">
          <span className="font-['Cinzel_Decorative'] text-sm tracking-[0.12em] text-white/80">
            THE CINE ART
          </span>

          {/* Mobile Instagram Icon */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit The Cine Art on Instagram (opens in a new tab)"
            tabIndex={menuOpen ? undefined : -1}
            className="group flex items-center justify-center text-[#F5F2ED] transition-all duration-300 hover:scale-110 hover:text-white"
          >
            <InstagramIcon size={45} />
          </a>
        </div>
      </div>
    </>
  )
}