import { FiActivity, FiFeather, FiHeart, FiShield } from 'react-icons/fi'
import ParticleCanvas from '../components/ParticleCanvas'
import ScrollReveal from '../components/ScrollReveal'

const methodCards = [
  {
    icon: FiActivity,
    title: 'Regulate first',
    text: 'We begin by slowing the system down, helping your body move from protection into presence.',
  },
  {
    icon: FiFeather,
    title: 'Release gently',
    text: 'Breath patterns create space for emotion to move without forcing, fixing, or performing.',
  },
  {
    icon: FiHeart,
    title: 'Integrate softly',
    text: 'The experience closes with grounding, reflection, and simple tools you can carry into daily life.',
  },
]

const experienceNotes = [
  'Guided conscious breathing',
  'Somatic awareness cues',
  'Music-led emotional release',
  'Grounding and integration',
]

export default function About() {
  return (
    <section id="about" className="section-shell section-padding-lg" style={{ background: 'var(--bg-secondary)' }}>
      <ParticleCanvas particleCount={28} color="rgba(245, 220, 117, 0.18)" maxSize={1.2} speed={0.13} />
      <div className="absolute inset-x-0 top-0 h-28" style={{ background: 'linear-gradient(180deg, var(--bg-primary), transparent)' }} aria-hidden="true" />

      <div className="container-premium relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal>
            <div className="sticky top-28">
              <span className="section-kicker">Why breathwork</span>
              <h2 className="section-title section-title-sm">
                An ancient practice, redesigned as a <span className="text-gold-gradient">modern healing experience.</span>
              </h2>
              <p className="section-subtitle">
                Science of Breath combines guided breathing, nervous-system education, music, and reflective integration to help you reconnect with the body instead of fighting the mind.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5">
            <ScrollReveal delay={0.12}>
              <article className="glass-strong p-7 md:p-10">
                <p className="font-playfair text-2xl italic leading-relaxed md:text-3xl" style={{ color: 'var(--gold-light)' }}>
                  This is not about escaping your feelings. It is about creating enough safety for your body to finally process them.
                </p>
                <p className="mt-6 text-base leading-loose" style={{ color: 'var(--text-muted)' }}>
                  Each session is designed as a premium emotional reset: clear guidance, intentional pacing, gentle breath sequences, and a grounded close so the experience feels beautiful, safe, and easy to follow.
                </p>
              </article>
            </ScrollReveal>

            <div className="grid gap-5 md:grid-cols-3">
              {methodCards.map((card, index) => (
                <ScrollReveal key={card.title} delay={0.2 + index * 0.08}>
                  <article className="glass glass-hover h-full p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: 'rgba(212,175,55,0.075)', border: '1px solid rgba(212,175,55,0.14)' }}>
                      <card.icon size={22} style={{ color: 'var(--gold-light)' }} />
                    </div>
                    <h3 className="font-cinzel text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{card.text}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.3}>
              <div className="premium-card grid gap-6 p-7 md:grid-cols-[1fr_0.72fr] md:p-8">
                <div>
                  <p className="font-inter text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--gold)' }}>Inside the session</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {experienceNotes.map((note) => (
                      <div key={note} className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <span className="h-2 w-2 rounded-full" style={{ background: 'var(--gold)', boxShadow: '0 0 16px rgba(212,175,55,0.8)' }} />
                        <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>{note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[22px] p-5" style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.16)' }}>
                  <FiShield size={24} style={{ color: 'var(--gold-light)' }} />
                  <h4 className="font-cinzel mt-4 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Safety note</h4>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Breathwork can be powerful. Participants are always invited to go at their own pace and pause whenever needed.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
