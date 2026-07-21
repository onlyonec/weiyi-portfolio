import { useStickyScene } from "../../hooks/useStickyScene"
import { DailyQuestionsVisual } from "../DailyQuestionsVisual"

export function ProductScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="product">
      <div className="sticky-scene__visual">
        <div
          style={{ textAlign: "center", width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          <DailyQuestionsVisual />
          <span className="badge-live" style={{ marginTop: "1.25rem" }}>
            Live today
          </span>
        </div>
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>Meet GoalGrid</h3>
          <div className="scene__text">
            <p>
              This is GoalGrid. Every evening, you answer a handful of "did I do my best to&hellip;?" questions and
              score each one, one to ten. About two minutes.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              The ten circles make scoring visual and honest — there's nowhere to hide a "good enough." A weekly review
              surfaces the pattern: which questions keep scoring low, which days are hardest, whether effort is actually
              building.
            </p>
            <p>
              What compounds isn't the score. It's the identity underneath it. The daily practice of looking at your own
              effort rewires how you see yourself — from someone who intends to someone who acts.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
