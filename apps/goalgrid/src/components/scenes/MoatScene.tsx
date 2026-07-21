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
              Every rule in GoalGrid traces to research. Effort framing and self-scoring over outcomes draws on a
              meta-analysis of 138 studies and 19,951 participants showing that progress monitoring has meaningful
              effects on goal pursuit. The emphasis on self-determined motivation is grounded in Self-Determination
              Theory, supported by decades of peer-reviewed evidence across cultures and domains.
            </p>
            <p>
              The moat isn't a feature list. It's that we know why every piece is there — and a clone that copies the
              shape without the spine falls apart the first month, exactly like every other tool without a method.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
