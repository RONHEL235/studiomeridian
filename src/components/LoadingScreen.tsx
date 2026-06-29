import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE } from '@/utils/constants'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onComplete()
      return
    }

    const duration = 2200
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const next = Math.min(elapsed / duration, 1)
      setProgress(next)

      if (next < 1) {
        requestAnimationFrame(tick)
      } else {
        setIsComplete(true)
        setTimeout(onComplete, 600)
      }
    }

    requestAnimationFrame(tick)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-canvas"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          aria-live="polite"
          aria-busy={!isComplete}
        >
          <motion.p
            className="heading-display text-[clamp(2.5rem,8vw,5rem)] text-ink"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {SITE.name}
          </motion.p>

          <motion.p
            className="label-caps mt-6 text-ink-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {SITE.tagline}
          </motion.p>

          <div className="absolute bottom-16 left-1/2 w-48 -translate-x-1/2">
            <div className="h-px w-full overflow-hidden bg-line">
              <motion.div
                className="h-full bg-ink"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <p className="label-caps mt-4 text-center text-ink-faint">
              {String(Math.round(progress * 100)).padStart(3, '0')}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
