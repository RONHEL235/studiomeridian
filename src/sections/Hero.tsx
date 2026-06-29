import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { fadeIn } from '@/animations/variants'

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end section-padding pb-20 pt-32">
      <div className="mx-auto w-full max-w-[1600px]">
        <motion.p
          className="label-caps mb-8 text-ink-muted"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          Digital Studio — Est. 2019
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            className="heading-display text-[clamp(3.5rem,12vw,10rem)] text-ink"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Where silence
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            className="heading-display ml-[clamp(2rem,15vw,12rem)] text-[clamp(3.5rem,12vw,10rem)] italic text-ink-muted"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            becomes form
          </motion.h1>
        </div>

        <motion.div
          className="mt-16 flex flex-col gap-8 lg:mt-24 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="editorial-width text-lg leading-relaxed text-ink-muted lg:text-xl">
            We design immersive digital narratives for brands, artists, and
            institutions who believe in the power of restraint.
          </p>

          <Button asChild data-cursor="hover">
            <Link to="/work">View Selected Work</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="text-ink-faint" size={20} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  )
}
