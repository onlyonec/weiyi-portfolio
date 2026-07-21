import { useScrollReveal } from "../../hooks/useScrollReveal"
import { GoalGrid } from "../GoalGrid"

const fullCells = Array.from({ length: 16 }, (_, i) => ({
  id: `vision-cell-${i}`,
  score: Math.random() > 0.2 ? Math.floor(Math.random() * 10) + 1 : undefined,
}))

export function VisionScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="scene scene--full" id="vision">
      <div className="scene__inner" style={{ textAlign: "center" }}>
        <div style={{ margin: "0 auto 2rem", width: 240 }}>
          <GoalGrid cells={fullCells} mode="reassemble" ariaLabel="Full GoalGrid scoring grid reassembled" />
        </div>
        <h1 data-reveal className="headline" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
          Rewards fade.
          <br />
          Identity lasts.
        </h1>
        <p className="subhead">We'd love to build it with you.</p>
        <div className="cta">
          <a href="https://github.com/onlyonec" target="_blank" rel="noopener noreferrer" className="cta__link">
            GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}
