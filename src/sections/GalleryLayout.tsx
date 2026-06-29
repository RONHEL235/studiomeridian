import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'
import { GALLERY_ITEMS } from '@/utils/constants'
import { cn } from '@/lib/utils'
import { staggerContainer, fadeUp } from '@/animations/variants'

export function GalleryLayout() {
  const headerRef = useReveal<HTMLDivElement>()

  return (
    <section className="section-padding" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-[1600px]">
        <div ref={headerRef} className="mb-16 flex flex-col gap-6 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label-caps mb-4 text-ink-muted">Selected Works</p>
            <AnimatedText
              text="Archive"
              as="h2"
              id="gallery-heading"
              className="heading-display text-[clamp(2.5rem,6vw,5rem)] text-ink"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted lg:text-right">
            Six projects exploring the boundary between presence and absence.
          </p>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5%' }}
        >
          {GALLERY_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              className={cn(
                'group',
                index === 0 && 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
                index === 3 && 'lg:col-span-2',
              )}
            >
              <Link
                to="/work"
                className="block"
                data-cursor="hover"
                aria-label={`View ${item.title}`}
              >
                <div
                  className={cn(
                    'relative overflow-hidden bg-canvas-dark',
                    index === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]',
                    index === 3 && 'aspect-[16/9]',
                  )}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/10" />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl text-ink lg:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{item.category}</p>
                  </div>
                  <span className="label-caps text-ink-faint">{item.year}</span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
