import { useScrollReveal } from "../../hooks/useScrollReveal"
import { DailyQuestionsVisual } from "../DailyQuestionsVisual"

export function VisionScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="scene scene--full" id="vision">
      <div className="scene__inner" style={{ textAlign: "center" }}>
        <div style={{ margin: "0 auto 2rem", maxWidth: 400 }}>
          <DailyQuestionsVisual />
        </div>
        <h2 data-reveal className="headline" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
          Rewards fade.
          <br />
          Identity lasts.
        </h2>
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
