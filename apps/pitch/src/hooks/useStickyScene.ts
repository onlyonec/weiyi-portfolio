import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

interface StickySceneOptions {
  /** Selector for text blocks that drive state changes */
  blocks?: string
  /** Selector for the visual panel (pinned side) */
  visual?: string
  /** Number of states/scenes within this sticky */
  stateCount?: number
}

export function useStickyScene<T extends HTMLElement>(options: StickySceneOptions = {}) {
  const ref = useRef<T>(null)
  const { blocks = ".sticky-scene__block", visual = ".sticky-scene__visual", stateCount } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const visualEl = el.querySelector<HTMLElement>(visual)
    const blockEls = el.querySelectorAll<HTMLElement>(blocks)
    if (!visualEl || blockEls.length === 0) return

    const count = stateCount ?? blockEls.length

    // Pin the visual
    ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: () => `+=${el.scrollHeight - window.innerHeight}`,
      pin: visualEl,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    })

    // Animate visual state changes as each block scrolls into view
    blockEls.forEach((block, i) => {
      const progressStart = i / count

      ScrollTrigger.create({
        trigger: block,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          visualEl.dataset.state = String(i)
          visualEl.dataset.progress = String(progressStart)
        },
        onEnterBack: () => {
          visualEl.dataset.state = String(i)
          visualEl.dataset.progress = String(progressStart)
        },
      })
    })

    return () => {
      const triggers = ScrollTrigger.getAll()
      for (let i = 0; i < triggers.length; i++) {
        triggers[i].kill()
      }
    }
  }, [blocks, visual, stateCount])

  return ref
}
