import phaseProgressionSvg from "../../assets/phase-progression.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function GrowthScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="growth">
      <div className="sticky-scene__visual">
        <img
          src={phaseProgressionSvg}
          alt="Phase progression: Launch, Settling, Ownership, Independence"
          style={{ maxHeight: "60vh" }}
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>It grows up with the kid</h3>
          <div className="scene__text">
            <p>Most kids' apps assume the parent runs it forever. GoalGrid is built to work itself out of a job.</p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              It starts parent-led. Within weeks the habit stabilises. Within months the kid is writing their own
              questions. By the end, they run their own weekly review and you're just doing the practice beside them.
            </p>
            <p>
              The product literally matures as the child does — from a tool the parent drives to a habit the kid owns.
              That's retention that doesn't depend on nagging.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
