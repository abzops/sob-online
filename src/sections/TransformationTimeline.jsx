import ScrollReveal from '../components/ScrollReveal'

const stages = [
  {
    number: '01',
    title: 'Noise',
    headline: 'Mental chaos becomes visible.',
    description: 'You notice the anxious loops, shallow breathing, jaw tension, and the body patterns that keep you braced.',
    color: 'rgba(216, 150, 125, 0.78)',
  },
  {
    number: '02',
    title: 'Awareness',
    headline: 'The body starts speaking clearly.',
    description: 'Guided cues help you identify where emotion lives, without judging, analysing, or pushing it away.',
    color: 'rgba(220, 185, 105, 0.82)',
  },
  {
    number: '03',
    title: 'Breath',
    headline: 'You regulate from the inside out.',
    description: 'Breathing rhythms support parasympathetic activation, helping the system shift from tension toward safety.',
    color: 'rgba(212, 175, 55, 0.92)',
  },
  {
    number: '04',
    title: 'Release',
    headline: 'Pressure begins to move.',
    description: 'Old emotion may soften through tears, warmth, tingles, silence, or simple spaciousness in the body.',
    color: 'rgba(212, 204, 135, 0.88)',
  },
  {
    number: '05',
    title: 'Integration',
    headline: 'Peace becomes practical.',
    description: 'You leave with grounded clarity and breath tools you can use in conversations, work, sleep, and stress.',
    color: 'rgba(255, 243, 188, 0.96)',
  },
]

export default function TransformationTimeline() {
  return (
    <section id="transformation" className="section-shell section-padding-lg" style={{ background: 'var(--bg-secondary)' }}>
      <div className="absolute inset-x-0 top-0 h-28" style={{ background: 'linear-gradient(180deg, var(--bg-primary), transparent)' }} aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.055), transparent 66%)' }} aria-hidden="true" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-kicker mx-auto">The journey</span>
            <h2 className="section-title section-title-sm mx-auto">
              From inner chaos to embodied <span className="text-gold-gradient">calm.</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A simple five-stage arc designed to make the experience feel clear before you ever step into the room.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative mt-16">
          <div className="absolute left-[20px] top-0 hidden h-full w-px md:left-1/2 md:block" style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.22), transparent)' }} aria-hidden="true" />

          <div className="grid gap-6">
            {stages.map((stage, index) => (
              <ScrollReveal key={stage.number} delay={index * 0.08}>
                <article className="relative grid gap-6 md:grid-cols-2 md:items-stretch">
                  <div className={`premium-card p-7 md:p-8 ${index % 2 === 1 ? 'md:order-2' : 'md:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-inter text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: stage.color }}>Stage {stage.number}</span>
                      <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${stage.color}, transparent)` }} />
                    </div>
                    <h3 className="font-cinzel mt-5 text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>{stage.title}</h3>
                    <p className="font-playfair mt-4 text-2xl italic leading-snug" style={{ color: 'var(--gold-light)' }}>{stage.headline}</p>
                    <p className="mt-4 text-sm leading-relaxed md:text-base" style={{ color: 'var(--text-muted)' }}>{stage.description}</p>
                  </div>

                  <div className={`hidden items-center justify-center md:flex ${index % 2 === 1 ? 'md:order-1' : 'md:order-2'}`}>
                    <div className="relative flex h-full min-h-[220px] w-full items-center justify-center rounded-[28px]" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.055)' }}>
                      <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: stage.color, boxShadow: `0 0 34px ${stage.color}` }} />
                      <span className="font-cinzel text-[8rem] font-bold leading-none" style={{ color: 'rgba(212,175,55,0.08)' }}>{stage.number}</span>
                    </div>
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
