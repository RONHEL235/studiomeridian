import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useIsDesktop } from '@/hooks/useMediaQuery'

export function CustomCursor() {
  const isDesktop = useIsDesktop()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!isDesktop) return

    document.body.classList.add('hide-cursor')

    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleLeave = () => setIsVisible(false)
    const handleEnter = () => setIsVisible(true)

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setIsHovering(
        !!target.closest('a, button, [data-cursor="hover"]'),
      )
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    document.documentElement.addEventListener('mouseleave', handleLeave)
    document.documentElement.addEventListener('mouseenter', handleEnter)

    return () => {
      document.body.classList.remove('hide-cursor')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
      document.documentElement.removeEventListener('mouseenter', handleEnter)
    }
  }, [isDesktop])

  if (!isDesktop) return null

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[150] mix-blend-difference"
      animate={{
        x: position.x - (isHovering ? 24 : 8),
        y: position.y - (isHovering ? 24 : 8),
        width: isHovering ? 48 : 16,
        height: isHovering ? 48 : 16,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      aria-hidden="true"
    >
      <div className="h-full w-full rounded-full border border-white bg-white/10" />
    </motion.div>
  )
}
