import { useStickyScene } from "../../hooks/useStickyScene"
import { DailyQuestionsVisual } from "../DailyQuestionsVisual"

export function ProductScene() {
  const stickyRef = useStickyScene({ stateCount: 3 })

  return (
    <section ref={stickyRef} className="sticky-scene" id="product">
      <div className="sticky-scene__visual">
        <div className="flex-center">
          <DailyQuestionsVisual />
          <span className="badge-live" style={{ marginTop: "var(--space-md)" }}>
            Live today
          </span>
        </div>
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h2>Meet GoalGrid</h2>
          <div className="scene__text">
            <p>
              Each evening, answer a few "did I do my best to&hellip;?" questions you wrote for yourself. Score the
              effort from one to ten. Two minutes.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>The ten circles make the score visible. Weekly reviews show which questions and days need attention.</p>
            <p>The number is only the entry point. The practice is learning to see yourself as someone who shows up.</p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <h2>It grows with you</h2>
          <div className="scene__text">
            <p>
              Start with daily scores. As the practice settles, weekly patterns, monthly trends, and quarterly resets
              add depth. More reflection arrives when you're ready for it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
