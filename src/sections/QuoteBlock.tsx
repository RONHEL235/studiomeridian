import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'

interface QuoteBlockProps {
  quote: string
  attribution: string
  role?: string
}

export function QuoteBlock({ quote, attribution, role }: QuoteBlockProps) {
  const ref = useReveal<HTMLElement>({ y: 40 })

  return (
    <section
      ref={ref}
      className="section-padding border-y border-line bg-canvas-dark"
      aria-label="Quote"
    >
      <div className="mx-auto max-w-[1600px] text-center">
        <AnimatedText
          text={`"${quote}"`}
          as="blockquote"
          className="heading-display mx-auto max-w-4xl text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.2] text-ink italic"
        />

        <footer className="mt-12">
          <cite className="label-caps not-italic text-ink">{attribution}</cite>
          {role && (
            <p className="mt-2 text-sm text-ink-muted">{role}</p>
          )}
        </footer>
      </div>
    </section>
  )
}
