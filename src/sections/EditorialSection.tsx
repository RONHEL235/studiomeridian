import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'
import { cn } from '@/lib/utils'

interface EditorialSectionProps {
  label: string
  title: string
  body: string[]
  align?: 'left' | 'right'
  index?: string
}

export function EditorialSection({
  label,
  title,
  body,
  align = 'left',
  index,
}: EditorialSectionProps) {
  const contentRef = useReveal<HTMLDivElement>({ y: 50 })
  const imageRef = useReveal<HTMLDivElement>({ y: 80, delay: 0.2 })

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-[1600px]">
        <div
          className={cn(
            'grid items-start gap-12 lg:grid-cols-12 lg:gap-20',
            align === 'right' && 'lg:[direction:rtl]',
          )}
        >
          <div
            ref={contentRef}
            className={cn(
              'lg:col-span-5 lg:[direction:ltr]',
              align === 'left' ? 'lg:col-start-1' : 'lg:col-start-8',
            )}
          >
            <div className="mb-8 flex items-center gap-4">
              {index && (
                <span className="label-caps text-ink-faint">{index}</span>
              )}
              <span className="label-caps text-ink-muted">{label}</span>
            </div>

            <AnimatedText
              text={title}
              as="h2"
              className="heading-display mb-10 text-[clamp(2rem,5vw,4rem)] text-ink"
            />

            <div className="space-y-6">
              {body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="editorial-width text-base leading-[1.8] text-ink-muted lg:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div
            ref={imageRef}
            className={cn(
              'lg:col-span-6 lg:[direction:ltr]',
              align === 'left' ? 'lg:col-start-7' : 'lg:col-start-1',
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-canvas-dark">
              <div className="absolute inset-0 bg-gradient-to-br from-stone-300/40 via-stone-200/20 to-stone-400/30" />
              <div className="absolute inset-8 border border-line" />
              <p className="absolute bottom-8 left-8 label-caps text-ink-faint">
                Figure {index ?? '—'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
