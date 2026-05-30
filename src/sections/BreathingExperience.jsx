import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiPause, FiPlay, FiRefreshCw } from 'react-icons/fi'
import ScrollReveal from '../components/ScrollReveal'

const PHASES = [
  {
    label: 'Inhale Peace',
    short: 'Inhale',
    duration: 4000,
    instruction: 'Draw air in through the nose. Let the belly soften and rise.',
    scale: 1.34,
    glow: 0.35,
  },
  {
    label: 'Hold Awareness',
    short: 'Hold',
    duration: 4000,
    instruction: 'Stay gentle. Notice the body without forcing anything.',
    scale: 1.34,
    glow: 0.48,
  },
  {
    label: 'Exhale Pressure',
    short: 'Exhale',
    duration: 5000,
    instruction: 'Release slowly through the mouth. Let the shoulders drop.',
    scale: 0.94,
    glow: 0.18,
  },
]

export default function BreathingExperience() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const rafRef = useRef(0)
  const startRef = useRef(0)
  const elapsedRef = useRef(0)

  const currentPhase = PHASES[phaseIndex]

  useEffect(() => {
    elapsedRef.current = elapsed
  }, [elapsed])

  const progress = useMemo(() => Math.min(1, elapsed / currentPhase.duration), [elapsed, currentPhase.duration])
  const secondsLeft = Math.max(1, Math.ceil((currentPhase.duration - elapsed) / 1000))

  useEffect(() => {
    if (!isActive) return undefined

    startRef.current = performance.now() - elapsedRef.current

    const tick = (now) => {
      const nextElapsed = now - startRef.current

      if (nextElapsed >= currentPhase.duration) {
        setPhaseIndex((prev) => (prev + 1) % PHASES.length)
        setElapsed(0)
        return
      }

      setElapsed(nextElapsed)
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafRef.current)
  }, [isActive, phaseIndex, currentPhase.duration])

  const toggleBreathing = () => {
    if (!isActive && elapsed === 0) setPhaseIndex(0)
    setIsActive((active) => !active)
  }

  const resetBreathing = () => {
    setIsActive(false)
    setPhaseIndex(0)
    setElapsed(0)
  }

  return (
    <section id="breathing-experience" className="section-shell section-padding-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.055), transparent 65%)' }} aria-hidden="true" />
      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-kicker mx-auto">Interactive breath ritual</span>
            <h2 className="section-title section-title-sm mx-auto">
              Try a guided breath before you <span className="text-gold-gradient">join.</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A tiny preview of the session: inhale, pause, release. Follow the orb and let your body lead.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal delay={0.12} direction="right">
            <div className="premium-card p-6 sm:p-8">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-inter text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--gold)' }}>Current phase</p>
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={currentPhase.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                      className="font-cinzel mt-2 text-3xl font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {isActive ? currentPhase.label : 'Ready when you are'}
                    </motion.h3>
                  </AnimatePresence>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.18)' }}>
                  <span className="font-cinzel text-2xl font-bold" style={{ color: 'var(--gold-light)' }}>{isActive ? secondsLeft : '∞'}</span>
                </div>
              </div>

              <div className="relative mx-auto flex aspect-square max-w-[360px] items-center justify-center">
                {PHASES.map((_, index) => (
                  <span
                    key={index}
                    className="absolute rounded-full"
                    style={{
                      width: `${76 + index * 16}%`,
                      height: `${76 + index * 16}%`,
                      border: '1px solid rgba(212,175,55,0.08)',
                      animation: isActive ? `pulse-ring ${currentPhase.duration / 1000}s ease-in-out infinite ${index * 0.35}s` : 'none',
                    }}
                  />
                ))}

                <motion.button
                  type="button"
                  onClick={toggleBreathing}
                  className="relative flex h-[48%] w-[48%] items-center justify-center rounded-full border-0"
                  animate={{ scale: isActive ? currentPhase.scale : 1 }}
                  transition={{ duration: isActive ? currentPhase.duration / 1000 : 0.45, ease: 'easeInOut' }}
                  style={{
                    cursor: 'pointer',
                    background: `radial-gradient(circle at 38% 28%, rgba(255,243,188,${currentPhase.glow + 0.24}), rgba(212,175,55,${currentPhase.glow}) 44%, rgba(143,112,29,${currentPhase.glow * 0.48}) 68%, rgba(212,175,55,0.02) 100%)`,
                    boxShadow: `0 0 ${70 + currentPhase.glow * 140}px rgba(212,175,55,${currentPhase.glow}), inset 0 0 54px rgba(255,243,188,${currentPhase.glow * 0.45})`,
                  }}
                  aria-label={isActive ? 'Pause breathing guide' : 'Start breathing guide'}
                >
                  {isActive ? <FiPause size={42} style={{ color: 'var(--gold-pale)' }} /> : <FiPlay size={42} style={{ color: 'var(--gold-pale)', marginLeft: 4 }} />}
                </motion.button>
              </div>

              <div className="mt-8 h-2 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <motion.div
                  className="h-full origin-left rounded-full"
                  animate={{ scaleX: isActive ? progress : 0 }}
                  transition={{ duration: 0.1 }}
                  style={{ background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }}
                />
              </div>

              <div className="mt-5 flex justify-center gap-2" aria-label="Breathing phase indicators">
                {PHASES.map((phase, index) => (
                  <button
                    key={phase.label}
                    type="button"
                    onClick={() => {
                      setPhaseIndex(index)
                      setElapsed(0)
                    }}
                    className="rounded-full border-0 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]"
                    style={{
                      cursor: 'pointer',
                      color: index === phaseIndex ? '#080706' : 'var(--text-muted)',
                      background: index === phaseIndex ? 'var(--gold-light)' : 'rgba(255,255,255,0.045)',
                    }}
                  >
                    {phase.short}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.22} direction="left">
            <div className="grid gap-5">
              <div className="glass-strong p-7 md:p-9">
                <p className="font-inter text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--gold)' }}>Guidance</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentPhase.instruction}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="font-playfair mt-4 text-3xl italic leading-snug md:text-4xl"
                    style={{ color: 'var(--text-primary)' }}
                    aria-live="polite"
                  >
                    {isActive ? currentPhase.instruction : 'Tap start. Keep the breath gentle. Stop any time your body asks you to.'}
                  </motion.p>
                </AnimatePresence>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={toggleBreathing} className="btn-primary">
                    {isActive ? <FiPause size={17} /> : <FiPlay size={17} />}
                    <span>{isActive ? 'Pause Guide' : 'Start Breathing'}</span>
                  </button>
                  <button type="button" onClick={resetBreathing} className="btn-secondary">
                    <FiRefreshCw size={16} />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                {PHASES.map((phase, index) => (
                  <div key={phase.label} className="rounded-[22px] p-5" style={{ background: 'rgba(255,255,255,0.035)', border: index === phaseIndex ? '1px solid rgba(212,175,55,0.38)' : '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="font-cinzel text-2xl font-bold" style={{ color: index === phaseIndex ? 'var(--gold-light)' : 'rgba(212,175,55,0.28)' }}>0{index + 1}</span>
                    <h4 className="font-cinzel mt-3 text-base font-semibold" style={{ color: 'var(--text-primary)' }}>{phase.short}</h4>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{phase.duration / 1000} seconds of focused attention.</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
