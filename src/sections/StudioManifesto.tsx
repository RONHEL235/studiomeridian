import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'

export function StudioManifesto() {
  const ref = useReveal<HTMLElement>({ y: 50 })

  return (
    <section ref={ref} className="section-padding">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-caps text-ink-muted">Philosophy</p>
          </div>

          <div className="lg:col-span-8">
            <AnimatedText
              text="We believe the most powerful designs are those that know when to stop."
              as="h2"
              className="heading-display mb-12 text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.15] text-ink"
            />

            <div className="grid gap-12 sm:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Intention',
                  text: 'Every pixel, every pause, every transition serves a narrative purpose.',
                },
                {
                  num: '02',
                  title: 'Restraint',
                  text: 'We subtract until only the essential remains — clarity through reduction.',
                },
                {
                  num: '03',
                  title: 'Presence',
                  text: 'Immersive experiences built on patience, not spectacle.',
                },
              ].map((item) => (
                <div key={item.num}>
                  <span className="label-caps text-ink-faint">{item.num}</span>
                  <h3 className="mt-4 font-serif text-2xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
