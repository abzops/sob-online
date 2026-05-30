import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowRight, FiClock, FiHeart, FiPlayCircle, FiShield, FiUsers } from 'react-icons/fi'
import ParticleCanvas from '../components/ParticleCanvas'

const proofPoints = [
  { icon: FiClock, label: '60–90 min guided session' },
  { icon: FiShield, label: 'Trauma-aware container' },
  { icon: FiUsers, label: 'Online & offline cohorts' },
]

const stats = [
  { value: '03', label: 'Breathing phases' },
  { value: '05', label: 'Journey stages' },
  { value: '01', label: 'Calmer nervous system' },
]

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return undefined

    const handleMouseMove = (event) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [prefersReducedMotion])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="section-shell relative flex min-h-screen items-center overflow-hidden pt-24"
      style={{ background: 'linear-gradient(180deg, rgba(5,5,6,0.3) 0%, rgba(5,5,6,0.98) 96%)' }}
    >
      <ParticleCanvas particleCount={72} color="rgba(245, 220, 117, 0.28)" maxSize={1.7} speed={0.22} />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0.025) 36%, transparent 70%)',
          transform: `translate(calc(-50% + ${mousePos.x * 28}px), calc(-50% + ${mousePos.y * 24}px))`,
          transition: 'transform 0.45s ease-out',
          animation: 'breathe 9s ease-in-out infinite',
        }}
      />

      <div className="container-premium relative z-10 grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18 }}
            className="section-kicker"
          >
            A sacred nervous-system reset
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel mt-7 max-w-[850px] text-[clamp(3rem,7.4vw,7.75rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
          >
            Your breath still <span className="text-gold-gradient text-glow">remembers peace.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58 }}
            className="mt-7 max-w-[690px] text-[clamp(1.05rem,1.8vw,1.32rem)] leading-[1.85]"
            style={{ color: 'var(--text-secondary)' }}
          >
            A premium guided breathwork experience for anxiety, overthinking, burnout, emotional release, and deeper self-connection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.78 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <button onClick={() => scrollTo('participant-form')} className="btn-primary" id="hero-cta-primary">
              <span>Begin Your Journey</span>
              <FiArrowRight size={17} />
            </button>
            <button onClick={() => scrollTo('breathing-experience')} className="btn-secondary" id="hero-cta-secondary">
              <FiPlayCircle size={17} />
              <span>Try the Breath</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.94 }}
            className="mt-10 grid gap-3 sm:grid-cols-3"
          >
            {proofPoints.map((point) => (
              <div
                key={point.label}
                className="flex items-center gap-3 rounded-2xl px-4 py-3"
                style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.065)' }}
              >
                <point.icon size={17} style={{ color: 'var(--gold)' }} />
                <span className="text-[12px] font-semibold leading-snug" style={{ color: 'var(--text-muted)' }}>{point.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[520px] lg:ml-auto"
        >
          <div className="premium-card overflow-hidden p-5 sm:p-7">
            <div
              className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[28px]"
              style={{ background: 'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.16), rgba(255,255,255,0.035) 38%, rgba(0,0,0,0.22) 100%)', border: '1px solid rgba(212,175,55,0.12)' }}
            >
              <div className="absolute h-[76%] w-[76%] rounded-full" style={{ border: '1px solid rgba(212,175,55,0.12)', animation: 'pulse-ring 5.6s ease-in-out infinite' }} />
              <div className="absolute h-[58%] w-[58%] rounded-full" style={{ border: '1px solid rgba(245,220,117,0.18)', animation: 'pulse-ring 5.6s ease-in-out infinite 0.9s' }} />
              <div
                className="relative flex h-[46%] w-[46%] items-center justify-center rounded-full"
                style={{
                  background: 'radial-gradient(circle at 38% 30%, rgba(255,243,188,0.58), rgba(212,175,55,0.28) 42%, rgba(143,112,29,0.08) 70%, transparent 100%)',
                  boxShadow: '0 0 70px rgba(212, 175, 55, 0.30), inset 0 0 40px rgba(255, 243, 188, 0.18)',
                  animation: 'breathe 7.5s ease-in-out infinite',
                }}
              >
                <FiHeart size={42} style={{ color: 'var(--gold-pale)' }} />
              </div>

              <div className="absolute left-5 top-5 rounded-2xl px-4 py-3" style={{ background: 'rgba(5,5,6,0.56)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(18px)' }}>
                <p className="font-inter text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--gold)' }}>Session Flow</p>
                <p className="font-cinzel mt-1 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Inhale · Hold · Release</p>
              </div>

              <div className="absolute bottom-5 right-5 rounded-2xl px-4 py-3" style={{ background: 'rgba(5,5,6,0.56)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(18px)' }}>
                <p className="font-inter text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--text-dim)' }}>Mood after</p>
                <p className="font-cinzel mt-1 text-lg font-semibold" style={{ color: 'var(--gold-light)' }}>Lighter & Clearer</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl p-4 text-center" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="font-cinzel text-2xl font-bold" style={{ color: 'var(--gold-light)' }}>{stat.value}</div>
                  <div className="mt-1 text-[11px] leading-tight" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.45, duration: 0.8 }}
        onClick={() => scrollTo('emotional-pain')}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 border-0 bg-transparent"
        style={{ color: 'var(--text-dim)', cursor: 'pointer' }}
        aria-label="Scroll to next section"
      >
        <span className="font-inter text-[10px] font-bold uppercase tracking-[0.32em]">Scroll</span>
        <span className="h-9 w-px" style={{ background: 'linear-gradient(180deg, var(--gold), transparent)', animation: 'scrollIndicator 2.2s ease-in-out infinite' }} />
      </motion.button>
    </section>
  )
}
