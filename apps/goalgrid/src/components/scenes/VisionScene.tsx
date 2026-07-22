import { useScrollReveal } from "../../hooks/useScrollReveal"
import { DailyQuestionsVisual } from "../DailyQuestionsVisual"

export function VisionScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="scene scene--full scene--vision" id="vision">
      <div className="scene__inner scene__inner--center">
        <div className="vision-motif">
          <DailyQuestionsVisual />
        </div>
        <h2 data-reveal className="headline">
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
