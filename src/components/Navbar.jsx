import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { navLinks, siteConfig } from '../siteConfig'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#hero')
  const [scrollProgress, setScrollProgress] = useState(0)

  const trackedIds = useMemo(() => navLinks.map((link) => link.href.replace('#', '')), [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollTop > 32)
      setScrollProgress(scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0)

      const current = trackedIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .reverse()
        .find((section) => section.getBoundingClientRect().top <= 140)

      if (current) setActiveSection(`#${current.id}`)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [trackedIds])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [mobileOpen])

  const scrollTo = (event, href) => {
    event.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const navBackground = scrolled
    ? 'rgba(5, 5, 6, 0.78)'
    : 'linear-gradient(180deg, rgba(5, 5, 6, 0.74), rgba(5, 5, 6, 0))'

  return (
    <motion.header
      initial={{ y: -86, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 top-0 z-50"
      style={{
        background: navBackground,
        backdropFilter: scrolled ? 'blur(22px) saturate(130%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(22px) saturate(130%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212, 175, 55, 0.10)' : '1px solid transparent',
        boxShadow: scrolled ? '0 18px 55px rgba(0, 0, 0, 0.24)' : 'none',
      }}
    >
      <nav className="container-premium flex h-[76px] items-center justify-between" aria-label="Primary navigation">
        <a
          href="#hero"
          onClick={(event) => scrollTo(event, '#hero')}
          className="group flex items-center gap-3 no-underline"
          aria-label={`${siteConfig.brandName} home`}
        >
          <span
            className="relative flex h-11 w-11 items-center justify-center rounded-full"
            style={{
              background: 'radial-gradient(circle at 35% 28%, rgba(255,243,188,0.34), rgba(212,175,55,0.10) 44%, rgba(255,255,255,0.03))',
              border: '1px solid rgba(212, 175, 55, 0.24)',
              boxShadow: '0 0 34px rgba(212, 175, 55, 0.10)',
            }}
          >
            <span className="font-cinzel text-lg font-bold" style={{ color: 'var(--gold-light)' }}>S</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-cinzel text-[15px] font-bold tracking-[0.18em] uppercase" style={{ color: 'var(--text-primary)' }}>
              Science
            </span>
            <span className="font-inter text-[10px] font-bold tracking-[0.32em] uppercase" style={{ color: 'var(--gold)' }}>
              of Breath
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full px-2 py-2 lg:flex" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => scrollTo(event, link.href)}
                className="relative rounded-full px-4 py-3 font-inter text-[11px] font-bold uppercase tracking-[0.18em] no-underline transition-colors duration-300"
                style={{ color: isActive ? 'var(--gold-light)' : 'var(--text-muted)' }}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'rgba(212, 175, 55, 0.09)', border: '1px solid rgba(212, 175, 55, 0.18)' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost min-h-0 px-4 py-3 text-[11px]"
            aria-label="Open WhatsApp contact"
          >
            <span>WhatsApp</span>
          </a>
          <button onClick={(event) => scrollTo(event, '#participant-form')} className="btn-primary min-h-0 px-5 py-3 text-[11px]">
            <span>Join Now</span>
            <FiArrowRight size={15} />
          </button>
        </div>

        <button
          className="relative z-50 flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.18)' }}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-[5px]">
            <span
              className="block h-[2px] w-5 rounded-full transition-transform duration-300"
              style={{ background: 'var(--gold-light)', transform: mobileOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block h-[2px] w-5 rounded-full transition-opacity duration-300"
              style={{ background: 'var(--gold-light)', opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="block h-[2px] w-5 rounded-full transition-transform duration-300"
              style={{ background: 'var(--gold-light)', transform: mobileOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}
            />
          </span>
        </button>
      </nav>

      <div className="absolute bottom-0 left-0 h-[2px]" style={{ width: `${scrollProgress}%`, background: 'linear-gradient(90deg, transparent, var(--gold-light), var(--gold))' }} />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: 'rgba(5, 5, 6, 0.96)', backdropFilter: 'blur(28px)', WebkitBackdropFilter: 'blur(28px)' }}
          >
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="container-premium flex min-h-screen flex-col justify-center gap-4 py-28"
            >
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => scrollTo(event, link.href)}
                  className="font-cinzel text-3xl font-semibold no-underline"
                  style={{ color: activeSection === link.href ? 'var(--gold-light)' : 'var(--text-primary)' }}
                >
                  <span className="mr-4 font-inter text-xs tracking-[0.24em]" style={{ color: 'var(--gold)' }}>
                    0{index + 1}
                  </span>
                  {link.label}
                </a>
              ))}
              <div className="mt-8 grid gap-3">
                <button onClick={(event) => scrollTo(event, '#participant-form')} className="btn-primary">
                  <span>Reserve Your Seat</span>
                  <FiArrowRight size={17} />
                </button>
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
