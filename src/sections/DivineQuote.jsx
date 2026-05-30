import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'

const quotes = [
  'Your nervous system is not your enemy. It is the part of you that tried to keep you safe.',
  'Breathe slowly. Heal deeply. Return gently.',
  'The body remembers what the mind had to hide.',
  'Stillness is not the absence of movement. It is the presence of safety.',
  'Every exhale is a quiet permission to let go.',
]

export default function DivineQuote() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length)
    }, 6500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="divine-quotes" className="section-shell py-24 md:py-36" style={{ background: 'var(--bg-secondary)' }}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.18), transparent)' }} aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.18), transparent)' }} aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.055), transparent 63%)', animation: 'breathe 10s ease-in-out infinite' }} aria-hidden="true" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl text-center">
            <div className="font-cinzel mb-8 text-4xl" style={{ color: 'rgba(212,175,55,0.25)' }}>✦</div>
            <div className="flex min-h-[190px] items-center justify-center px-2">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={currentIndex}
                  initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="font-playfair text-[clamp(1.65rem,4vw,3.7rem)] italic leading-[1.25]"
                  style={{ color: 'var(--gold-light)' }}
                >
                  “{quotes[currentIndex]}”
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-9 flex justify-center gap-2" aria-label="Quote selector">
              {quotes.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className="rounded-full border-0 transition-all duration-300"
                  style={{
                    width: index === currentIndex ? 30 : 8,
                    height: 8,
                    cursor: 'pointer',
                    background: index === currentIndex ? 'var(--gold-light)' : 'rgba(212,175,55,0.18)',
                  }}
                  aria-label={`Show quote ${index + 1}`}
                />
              ))}
            </div>
            <div className="font-cinzel mt-8 text-4xl" style={{ color: 'rgba(212,175,55,0.25)' }}>✦</div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
