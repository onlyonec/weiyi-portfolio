import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealOptions {
  /** Elements matching this selector within the container will be revealed */
  target?: string
  /** Distance to fade up (px) */
  distance?: number
  /** Duration of the animation (s) */
  duration?: number
  /** Stagger delay between elements (s) */
  stagger?: number
  /** Start trigger position */
  start?: string
  /** End trigger position */
  end?: string
}

export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const ref = useRef<T>(null)
  const {
    target = "[data-reveal]",
    distance = 60,
    duration = 0.7,
    stagger = 0.15,
    start = "top 85%",
    end = "top 20%",
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      // Just make everything visible immediately
      el.querySelectorAll<HTMLElement>(target).forEach((child) => {
        child.style.opacity = "1"
        child.style.transform = "none"
      })
      return
    }

    const elements = el.querySelectorAll<HTMLElement>(target)
    if (elements.length === 0) return

    // Set initial state
    gsap.set(elements, { opacity: 0, y: distance })

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      onEnter: () => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: "power2.out",
          overwrite: "auto",
        })
      },
      once: true,
    })

    return () => {
      st.kill()
    }
  }, [target, distance, duration, stagger, start, end])

  return ref
}
