import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { lineReveal } from '@/animations/variants'

interface AnimatedTextProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'blockquote'
  className?: string
  delay?: number
  splitBy?: 'words' | 'lines' | 'chars'
  id?: string
}

export function AnimatedText({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  splitBy = 'words',
  id,
}: AnimatedTextProps) {
  const parts =
    splitBy === 'chars'
      ? text.split('')
      : splitBy === 'lines'
        ? text.split('\n')
        : text.split(' ')

  return (
    <Tag className={cn('overflow-hidden', className)} aria-label={text} id={id}>
      <motion.span
        className="inline-flex flex-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        transition={{ delayChildren: delay, staggerChildren: splitBy === 'chars' ? 0.02 : 0.06 }}
      >
        {parts.map((part, index) => (
          <span key={`${part}-${index}`} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              variants={lineReveal}
              custom={index}
            >
              {part}
              {splitBy === 'words' && index < parts.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

interface SplitHeadingProps {
  lines: string[]
  className?: string
  delay?: number
}

export function SplitHeading({ lines, className, delay = 0 }: SplitHeadingProps) {
  return (
    <div className={cn('space-y-1', className)}>
      {lines.map((line, index) => (
        <AnimatedText
          key={line}
          text={line}
          as="h2"
          delay={delay + index * 0.15}
          className="heading-display block text-[clamp(2.5rem,7vw,6rem)]"
        />
      ))}
    </div>
  )
}
