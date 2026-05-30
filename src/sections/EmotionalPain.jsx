import { FiBattery, FiCloud, FiHeart, FiMoon, FiSunrise, FiZap } from 'react-icons/fi'
import ScrollReveal from '../components/ScrollReveal'

const painCards = [
  {
    icon: FiCloud,
    title: 'Anxiety in the body',
    description: 'A tight chest, shallow breath, restless mind, and a feeling that peace is always just out of reach.',
  },
  {
    icon: FiZap,
    title: 'Overthinking loops',
    description: 'The same conversations, fears, and what-ifs replaying until your body forgets how to soften.',
  },
  {
    icon: FiBattery,
    title: 'Emotional exhaustion',
    description: 'You keep functioning, helping, smiling, and showing up — while quietly running on empty inside.',
  },
  {
    icon: FiSunrise,
    title: 'Burnout & numbness',
    description: 'The drive is there, but your energy is gone. The nervous system asks for repair, not more pressure.',
  },
  {
    icon: FiMoon,
    title: 'Restless sleep',
    description: 'Tired body, alert mind. Night becomes the place where everything you avoided finally gets loud.',
  },
  {
    icon: FiHeart,
    title: 'Stored emotion',
    description: 'Grief, anger, guilt, and old hurt do not disappear. They wait in the body for a safe release.',
  },
]

const gentleTruths = ['You are not broken.', 'Your body adapted to survive.', 'Your breath can become a bridge back.']

export default function EmotionalPain() {
  return (
    <section id="emotional-pain" className="section-shell section-padding-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="absolute inset-x-0 top-0 h-32" style={{ background: 'linear-gradient(180deg, var(--bg-primary), transparent)' }} aria-hidden="true" />
      <div className="absolute right-[-18%] top-[15%] h-[560px] w-[560px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.06), transparent 66%)' }} aria-hidden="true" />

      <div className="container-premium relative z-10">
        <div className="grid items-end gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <ScrollReveal>
            <div>
              <span className="section-kicker">What you may be carrying</span>
              <h2 className="section-title section-title-sm">
                You survived everything, but your nervous system never fully <span className="text-gold-gradient">rested.</span>
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="premium-card p-6 md:p-8">
              <p className="font-playfair text-2xl italic leading-relaxed md:text-3xl" style={{ color: 'var(--gold-light)' }}>
                Healing begins when your body finally feels safe enough to exhale.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {gentleTruths.map((truth) => (
                  <div key={truth} className="rounded-2xl px-4 py-3 text-sm font-semibold" style={{ color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    {truth}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {painCards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.07}>
              <article className="glass glass-hover glow-border group h-full p-7 md:p-8">
                <div className="mb-7 flex items-center justify-between gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-105"
                    style={{ background: 'rgba(212,175,55,0.075)', border: '1px solid rgba(212,175,55,0.14)' }}
                  >
                    <card.icon size={24} style={{ color: 'var(--gold-light)' }} />
                  </div>
                  <span className="font-cinzel text-4xl font-bold leading-none" style={{ color: 'rgba(212,175,55,0.12)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-cinzel text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{card.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
