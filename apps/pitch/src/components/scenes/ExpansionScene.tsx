import expansionSvg from "../../assets/goalgrid-pitch-expansion.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function ExpansionScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="expansion">
      <div className="sticky-scene__visual">
        <img
          src={expansionSvg}
          alt="Expansion fan-out: one-to-one family, one-to-many coach, one-to-class teacher, one-to-team"
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>How it gets big</h3>
          <div className="scene__text">
            <p>
              Here's the part I like most, because it's already built. From day one, GoalGrid has an
              accountability-partner model: one person can witness and sign off many people's check-ins. Today that's a
              parent and their kids.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              But that exact primitive is a coach and their students. A therapist and their clients. A teacher and a
              whole class. A youth team and their players.
            </p>
            <p>
              We don't pivot to reach those markets. We turn on seats. The consumer app earns the right to exist; the
              same architecture, unchanged, is how it becomes a platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
