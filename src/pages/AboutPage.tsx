import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'
import { FullScreenImage } from '@/sections/FullScreenImage'
import { QuoteBlock } from '@/sections/QuoteBlock'

const TEAM = [
  { name: 'Elena Voss', role: 'Creative Director' },
  { name: 'Marcus Chen', role: 'Design Lead' },
  { name: 'Amara Okonkwo', role: 'Motion & Interaction' },
  { name: 'Julian Reyes', role: 'Development' },
] as const

export function AboutPage() {
  const introRef = useReveal<HTMLDivElement>()
  const teamRef = useReveal<HTMLElement>({ y: 50 })

  return (
    <div className="pt-32">
      <header className="section-padding pb-8">
        <div ref={introRef} className="mx-auto max-w-[1600px]">
          <p className="label-caps mb-6 text-ink-muted">The Studio</p>
          <AnimatedText
            text="A practice rooted in patience"
            as="h1"
            className="heading-display max-w-4xl text-[clamp(2.5rem,7vw,6rem)] leading-[1.05] text-ink"
          />

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <p className="editorial-width text-lg leading-[1.8] text-ink-muted">
              Studio Meridian was founded on a simple conviction: that digital
              experiences can carry the same weight and intention as physical
              spaces. We work at the intersection of art direction, editorial
              design, and immersive technology.
            </p>
            <p className="editorial-width text-lg leading-[1.8] text-ink-muted">
              Based between Copenhagen and New York, our team of twelve operates
              as a collective — designers, developers, and strategists united by
              a shared reverence for craft and a distaste for the unnecessary.
            </p>
          </div>
        </div>
      </header>

      <FullScreenImage
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format&fit=crop"
        alt="Minimal studio interior with natural light"
        caption="Our workspace — designed for focus, conversation, and unhurried creation"
      />

      <section ref={teamRef} className="section-padding">
        <div className="mx-auto max-w-[1600px]">
          <p className="label-caps mb-12 text-ink-muted">Team</p>

          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <li
                key={member.name}
                className="bg-canvas p-8 transition-colors duration-500 hover:bg-canvas-dark"
              >
                <h3 className="font-serif text-2xl text-ink">{member.name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{member.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteBlock
        quote="We don't chase trends. We cultivate atmospheres."
        attribution="Marcus Chen"
        role="Design Lead"
      />
    </div>
  )
}
