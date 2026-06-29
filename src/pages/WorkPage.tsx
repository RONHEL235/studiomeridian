import { useReveal } from '@/hooks/useReveal'
import { AnimatedText } from '@/components/AnimatedText'
import { WORK_ITEMS } from '@/utils/constants'

interface WorkRowProps {
  item: (typeof WORK_ITEMS)[number]
  index: number
}

function WorkRow({ item, index }: WorkRowProps) {
  const rowRef = useReveal<HTMLLIElement>({ y: 40, delay: index * 0.05 })

  return (
    <li
      ref={rowRef}
      className="group grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-16"
    >
      <div className="overflow-hidden lg:col-span-5">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
      </div>

      <div className="lg:col-span-7">
        <div className="mb-4 flex items-center gap-4">
          <span className="label-caps text-ink-faint">{item.id}</span>
          <span className="label-caps text-ink-muted">{item.category}</span>
          <span className="label-caps ml-auto text-ink-faint">{item.year}</span>
        </div>

        <h2 className="heading-display text-[clamp(2rem,4vw,3.5rem)] text-ink">
          {item.title}
        </h2>

        <p className="editorial-width mt-6 text-base leading-relaxed text-ink-muted">
          {item.description}
        </p>
      </div>
    </li>
  )
}

export function WorkPage() {
  const headerRef = useReveal<HTMLDivElement>()

  return (
    <div className="pt-32">
      <header ref={headerRef} className="section-padding pb-8">
        <div className="mx-auto max-w-[1600px]">
          <p className="label-caps mb-6 text-ink-muted">Portfolio</p>
          <AnimatedText
            text="Selected Work"
            as="h1"
            className="heading-display text-[clamp(3rem,8vw,7rem)] text-ink"
          />
          <p className="editorial-width mt-10 text-lg leading-relaxed text-ink-muted">
            A curated collection of projects spanning brand identity, editorial
            design, and immersive digital experiences.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] section-padding pt-0">
        <ul className="divide-y divide-line border-y border-line">
          {WORK_ITEMS.map((item, index) => (
            <WorkRow key={item.id} item={item} index={index} />
          ))}
        </ul>
      </div>
    </div>
  )
}
