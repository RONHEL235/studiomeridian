import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { GrainOverlay } from '@/components/GrainOverlay'
import { ScrollProgress } from '@/components/ScrollProgress'
import { CustomCursor } from '@/components/CustomCursor'
import { useLenis } from '@/hooks/useLenis'
import { pageTransition } from '@/animations/variants'

export function MainLayout() {
  const location = useLocation()
  useLenis()

  return (
    <>
      <ScrollProgress />
      <GrainOverlay />
      <CustomCursor />
      <Navigation />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={pageTransition.initial}
          animate={pageTransition.animate}
          exit={pageTransition.exit}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </>
  )
}
