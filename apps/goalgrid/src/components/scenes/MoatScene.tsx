import corePrinciplesSvg from "../../assets/core-principles.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function MoatScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="moat">
      <div className="sticky-scene__visual">
        <img
          src={corePrinciplesSvg}
          alt="Nine core principles: Effort over outcome, Identity over rewards, Self-scoring, Daily ritual, Review cadence, Partner accountability, Phase progression, Written reflection, Research-backed"
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h2>The hard part is making it work</h2>
          <div className="scene__text">
            <p>Anyone can copy the screen. The work is keeping the loop useful after the novelty wears off.</p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="stat-callout">
            <span className="stat-callout__number">138 studies · 19,951 participants</span>
            <span className="stat-callout__label">Meta-analysis on progress monitoring and goal pursuit</span>
          </div>
          <div className="scene__text">
            <p>
              Research gives the method a spine. Good questions, honest scores, useful reviews, and trusted
              accountability still have to reinforce each other — for months, not days.
            </p>
            <p className="scene__note">
              The loop is built. Retention, partner participation, and outcomes will decide whether it becomes a moat.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
