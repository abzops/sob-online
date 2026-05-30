import { FiArrowRight, FiMessageCircle } from 'react-icons/fi'
import ParticleCanvas from '../components/ParticleCanvas'
import ScrollReveal from '../components/ScrollReveal'
import { siteConfig } from '../siteConfig'

export default function FinalCTA() {
  const scrollToForm = () => {
    const el = document.getElementById('participant-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="final-cta" className="section-shell section-padding-lg" style={{ background: 'radial-gradient(ellipse at 50% 60%, #1b140b 0%, #0c0c0e 48%, #050506 100%)' }}>
      <ParticleCanvas particleCount={38} color="rgba(245, 220, 117, 0.22)" maxSize={1.4} speed={0.16} />
      <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.095), transparent 65%)', animation: 'breathe 8s ease-in-out infinite' }} aria-hidden="true" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="premium-card mx-auto max-w-4xl overflow-hidden p-8 text-center md:p-14">
            <div className="font-cinzel mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full text-3xl" style={{ color: 'var(--gold-light)', background: 'rgba(212,175,55,0.09)', border: '1px solid rgba(212,175,55,0.18)' }}>
              ✦
            </div>
            <h2 className="font-cinzel text-[clamp(2.35rem,6vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.06em]">
              Take your first conscious <span className="text-gold-gradient text-glow">breath today.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-loose md:text-lg" style={{ color: 'var(--text-muted)' }}>
              Reserve your place, ask a question, or share what you are carrying. Your healing journey begins with one gentle yes.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <button onClick={scrollToForm} className="btn-primary" id="cta-join-workshop">
                <span>Reserve My Seat</span>
                <FiArrowRight size={17} />
              </button>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" id="cta-whatsapp">
                <FiMessageCircle size={17} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
