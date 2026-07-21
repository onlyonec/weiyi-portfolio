import expansionSvg from "../../assets/goalgrid-pitch-expansion.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function ExpansionScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="expansion">
      <div className="sticky-scene__visual">
        <img
          src={expansionSvg}
          alt="Expansion fan-out: one-to-one, one-to-many small group, one-to-class, one-to-team"
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>How it gets big</h3>
          <div className="scene__text">
            <p>
              Here's the part that scales. From day one, GoalGrid has an accountability-partner primitive: one person
              can observe another's check-ins and witness their progress. Today that's a shared practice between
              partners or family members.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              But that exact shape is a coach and their clients. A mentor and their mentees. A small group doing a
              shared practice. A team tracking their own goals side by side.
            </p>
            <p>
              We don't pivot to reach those markets — we turn on seats. The consumer subscription earns the right to
              exist; the same product architecture opens additional tiers. This is the long-term vision worth building
              toward.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
