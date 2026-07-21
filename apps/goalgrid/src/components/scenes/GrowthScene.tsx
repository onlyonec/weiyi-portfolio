import phaseProgressionSvg from "../../assets/phase-progression.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function GrowthScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="growth">
      <div className="sticky-scene__visual">
        <img
          src={phaseProgressionSvg}
          alt="Growth timeline: Starting structure, Settled habit, Self-directed practice, Independence"
          style={{ maxHeight: "60vh" }}
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>It grows with you</h3>
          <div className="scene__text">
            <p>
              Most habit tools assume you need the same thing forever. GoalGrid is built to work itself out of a job.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              It starts structured — guided questions and a daily reminder. Within weeks the habit stabilises. Within
              months you're writing your own questions and reviewing your own weekly patterns.
            </p>
            <p>
              Eventually, the structure fades into the background and the practice is just part of how you operate. The
              product matures as you do — from a tool to a habit you own. That's retention that doesn't depend on
              notifications.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
