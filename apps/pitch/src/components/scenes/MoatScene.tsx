import corePrinciplesSvg from "../../assets/core-principles.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function MoatScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="moat">
      <div className="sticky-scene__visual">
        <img
          src={corePrinciplesSvg}
          alt="Nine core principles of GoalGrid: Effort over outcome, Identity over rewards, Self-scoring, Daily ritual, Review cadence, Partner accountability, Phase progression, Written reflection, Research-backed"
          style={{ maxHeight: "80vh" }}
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>Why it's hard to copy</h3>
          <div className="scene__text">
            <p>A competitor can copy a screen in a weekend. They can't copy this.</p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              Every rule in GoalGrid traces to research — eleven books on performance and parenting, plus peer-reviewed
              studies. Effort framing, self-scoring, the review cadence, identity over rewards: none of it is invented,
              all of it is sourced.
            </p>
            <p>
              The moat isn't a feature list. It's that we know why every piece is there — and a clone that copies the
              shape without the spine falls apart the first month, exactly like the reward charts.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
