import { FiStar } from 'react-icons/fi'
import ScrollReveal from '../components/ScrollReveal'

const testimonials = [
  {
    name: 'Priya S.',
    location: 'Kochi, Kerala',
    text: 'I came carrying years of anxiety and sleepless nights. After one session, something softened. I slept through the night without waking up in panic.',
    tag: 'Anxiety & Sleep',
  },
  {
    name: 'Arjun M.',
    location: 'Bangalore, Karnataka',
    text: 'I was skeptical about breathwork. But the experience opened something in me — I cried, laughed, and felt lighter than I had in months.',
    tag: 'Emotional Release',
  },
  {
    name: 'Lakshmi R.',
    location: 'Thiruvananthapuram, Kerala',
    text: 'എന്റെ ജീവിതത്തിൽ ഒരു വലിയ മാറ്റം ഉണ്ടായി. Every session feels like coming home to myself.',
    tag: 'Inner Peace',
  },
  {
    name: 'Vikram D.',
    location: 'Chennai, Tamil Nadu',
    text: 'As a founder, burnout was my constant companion. Science of Breath gave me tools to regulate my nervous system that no productivity hack ever could.',
    tag: 'Burnout Recovery',
  },
  {
    name: 'Meera K.',
    location: 'Kozhikode, Kerala',
    text: 'I brought my teenage daughter along. Watching her discover the power of her own breath was beautiful.',
    tag: 'Family Healing',
  },
  {
    name: 'Rahul T.',
    location: 'Mumbai, Maharashtra',
    text: 'I went from constant overthinking to a calm clarity I did not know was possible. Months later, I still use the breath when life gets loud.',
    tag: 'Mental Clarity',
  },
]

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <FiStar key={index} size={14} style={{ color: 'var(--gold)', fill: 'var(--gold)' }} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [featured, ...cards] = testimonials

  return (
    <section id="testimonials" className="section-shell section-padding-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="grid items-end gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="section-kicker">Stories</span>
              <h2 className="section-title section-title-sm">
                Real people. Real softness. Real <span className="text-gold-gradient">release.</span>
              </h2>
            </div>
            <p className="section-subtitle lg:ml-auto">
              The experience is designed to feel premium, gentle, and deeply human — the kind of healing people remember in the body.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1.2fr]">
          <ScrollReveal delay={0.12} direction="right">
            <article className="premium-card flex h-full flex-col justify-between p-8 md:p-10">
              <div>
                <span className="inline-flex rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--gold-light)', background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.16)' }}>
                  Featured story
                </span>
                <p className="font-playfair mt-8 text-3xl italic leading-snug md:text-4xl" style={{ color: 'var(--text-primary)' }}>
                  “{featured.text}”
                </p>
              </div>
              <div className="mt-10 flex items-end justify-between gap-5 border-t pt-6" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                <div>
                  <Stars />
                  <p className="font-cinzel mt-4 text-lg font-semibold" style={{ color: 'var(--gold-light)' }}>{featured.name}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{featured.location}</p>
                </div>
                <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ color: 'var(--gold)', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.12)' }}>{featured.tag}</span>
              </div>
            </article>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {cards.map((testimonial, index) => (
              <ScrollReveal key={testimonial.name} delay={0.18 + index * 0.06}>
                <article className="glass glass-hover flex h-full flex-col p-6">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: 'var(--gold)', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.10)' }}>
                      {testimonial.tag}
                    </span>
                    <Stars />
                  </div>
                  <p className="flex-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>“{testimonial.text}”</p>
                  <div className="mt-6 border-t pt-5" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <p className="font-cinzel text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{testimonial.name}</p>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-dim)' }}>{testimonial.location}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
