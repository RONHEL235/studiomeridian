import { useEffect, useRef } from 'react'
import { gsap, registerGsapPlugins } from '@/animations/gsapConfig'

interface UseRevealOptions {
  y?: number
  opacity?: number
  duration?: number
  delay?: number
  start?: string
}

export function useReveal<T extends HTMLElement>(options: UseRevealOptions = {}) {
  const ref = useRef<T>(null)
  const {
    y = 60,
    opacity = 0,
    duration = 1.2,
    delay = 0,
    start = 'top 85%',
  } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    registerGsapPlugins()

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(element, { opacity: 1, y: 0 })
      return
    }

    gsap.set(element, { opacity, y })

    const tween = gsap.to(element, {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: 'play none none reverse',
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [y, opacity, duration, delay, start])

  return ref
}
