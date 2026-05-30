import { FiHeart, FiInstagram, FiMail, FiYoutube } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { navLinks, siteConfig } from '../siteConfig'

const socialLinks = [
  { icon: FiInstagram, href: siteConfig.instagramUrl, label: 'Instagram' },
  { icon: FaWhatsapp, href: siteConfig.whatsappUrl, label: 'WhatsApp' },
  { icon: FiYoutube, href: siteConfig.youtubeUrl, label: 'YouTube' },
  { icon: FiMail, href: `mailto:${siteConfig.email}`, label: 'Email' },
]

const quickLinks = [
  ...navLinks,
  { label: 'Register', href: '#participant-form' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (event, href) => {
    if (!href.startsWith('#')) return
    event.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer id="footer" className="relative" style={{ background: 'var(--bg-primary)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container-premium py-14 md:py-18">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.7fr_0.9fr]">
          <div>
            <a href="#hero" onClick={(event) => scrollToSection(event, '#hero')} className="inline-flex items-center gap-3 no-underline">
              <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.18)' }}>
                <span className="font-cinzel text-xl font-bold" style={{ color: 'var(--gold-light)' }}>S</span>
              </span>
              <span>
                <span className="font-cinzel block text-xl font-semibold" style={{ color: 'var(--gold-light)' }}>{siteConfig.brandName}</span>
                <span className="font-inter block text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--text-dim)' }}>{siteConfig.tagline}</span>
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              A premium guided breathwork experience for emotional healing, nervous-system regulation, and a more grounded relationship with yourself.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('#') ? undefined : '_blank'}
                  rel={social.href.startsWith('#') ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.065)', color: 'var(--text-muted)' }}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-cinzel text-sm font-semibold uppercase tracking-[0.22em]" style={{ color: 'var(--text-primary)' }}>Explore</h4>
            <ul className="mt-6 grid gap-3 p-0" style={{ listStyle: 'none' }}>
              {quickLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <a
                    href={link.href}
                    onClick={(event) => scrollToSection(event, link.href)}
                    className="text-sm no-underline transition-colors duration-300 hover:text-[var(--gold-light)]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cinzel text-sm font-semibold uppercase tracking-[0.22em]" style={{ color: 'var(--text-primary)' }}>Connect</h4>
            <div className="mt-6 grid gap-3">
              <a href={`mailto:${siteConfig.email}`} className="text-sm no-underline" style={{ color: 'var(--text-muted)' }}>{siteConfig.email}</a>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm no-underline" style={{ color: 'var(--text-muted)' }}>WhatsApp: {siteConfig.whatsappDisplay}</a>
            </div>

            <div className="mt-8 rounded-[22px] p-5" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.065)' }}>
              <p className="font-inter text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--gold)' }}>Replace contact info</p>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                Update email, WhatsApp, Instagram, and YouTube once in <code>src/siteConfig.js</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-7 md:flex-row" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <p className="text-xs" style={{ color: 'var(--text-dim)' }}>© {currentYear} {siteConfig.brandName}. All rights reserved.</p>
          <p className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-dim)' }}>
            Crafted with <FiHeart size={13} style={{ color: 'var(--gold)' }} /> for deeper healing.
          </p>
        </div>
      </div>
    </footer>
  )
}
