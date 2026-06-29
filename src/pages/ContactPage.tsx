import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'
import { Button } from '@/components/ui/button'
import { SITE } from '@/utils/constants'
import { ArrowUpRight } from 'lucide-react'

export function ContactPage() {
  const headerRef = useReveal<HTMLDivElement>()
  const formRef = useReveal<HTMLFormElement>({ y: 40, delay: 0.2 })

  return (
    <div className="min-h-screen pt-32">
      <div className="section-padding">
        <div className="mx-auto max-w-[1600px]">
          <div ref={headerRef}>
            <p className="label-caps mb-6 text-ink-muted">Contact</p>
            <AnimatedText
              text="Begin a conversation"
              as="h1"
              className="heading-display text-[clamp(2.5rem,7vw,6rem)] text-ink"
            />
            <p className="editorial-width mt-10 text-lg leading-relaxed text-ink-muted">
              We accept a limited number of commissions each season. Share your
              vision — we respond within five business days.
            </p>
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-12">
            <form
              ref={formRef}
              className="space-y-10 lg:col-span-7"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Contact form"
            >
              {[
                { id: 'name', label: 'Name', type: 'text' },
                { id: 'email', label: 'Email', type: 'email' },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="label-caps text-ink-muted">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required
                    className="mt-3 w-full border-b border-line bg-transparent py-3 text-lg text-ink outline-none transition-colors focus:border-ink"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="label-caps text-ink-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="mt-3 w-full resize-none border-b border-line bg-transparent py-3 text-lg text-ink outline-none transition-colors focus:border-ink"
                />
              </div>

              <Button type="submit" data-cursor="hover">
                Send Inquiry
              </Button>
            </form>

            <aside className="lg:col-span-4 lg:col-start-9">
              <p className="label-caps text-ink-muted">Direct</p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-4 flex items-center gap-2 font-serif text-2xl text-ink transition-opacity hover:opacity-60"
                data-cursor="hover"
              >
                {SITE.email}
                <ArrowUpRight size={20} strokeWidth={1} />
              </a>

              <div className="mt-16 space-y-8">
                <div>
                  <p className="label-caps text-ink-faint">Copenhagen</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Vesterbrogade 12<br />
                    1620 Copenhagen, DK
                  </p>
                </div>
                <div>
                  <p className="label-caps text-ink-faint">New York</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    45 Howard Street<br />
                    New York, NY 10013
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}
