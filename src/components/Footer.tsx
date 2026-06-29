import { Link } from 'react-router-dom'
import { Separator } from '@/components/ui/separator'
import { NAV_LINKS, SITE, SOCIAL_LINKS } from '@/utils/constants'

export function Footer() {
  return (
    <footer className="section-padding border-t border-line bg-canvas">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="heading-display text-[clamp(2rem,5vw,3.5rem)] text-ink">
              {SITE.name}
            </p>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-muted">
              A studio devoted to quiet excellence — crafting digital experiences
              with the patience of a gallery and the precision of editorial design.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-4 lg:col-start-8">
            <div>
              <p className="label-caps mb-6 text-ink-faint">Navigate</p>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="link-underline text-sm text-ink-muted transition-colors hover:text-ink"
                      data-cursor="hover"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label-caps mb-6 text-ink-faint">Connect</p>
              <ul className="space-y-3">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-sm text-ink-muted transition-colors hover:text-ink"
                      data-cursor="hover"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="link-underline text-sm text-ink-muted transition-colors hover:text-ink"
                    data-cursor="hover"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-caps text-ink-faint">
            © {SITE.year} {SITE.name}
          </p>
          <p className="label-caps text-ink-faint">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
