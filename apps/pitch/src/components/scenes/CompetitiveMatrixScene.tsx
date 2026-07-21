import competitiveMatrixSvg from "../../assets/goalgrid-pitch-competitive-matrix.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function CompetitiveMatrixScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="competitive">
      <div className="reveal-scene__visual">
        <img
          src={competitiveMatrixSvg}
          alt="Competitive 2x2 matrix: GoalGrid alone in top-right quadrant (intrinsic + research-backed)"
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          Different by design
        </h2>
        <div data-reveal className="scene__text">
          <p>
            Put the whole category on two axes. Left to right: does it rely on rewards, or on genuine motivation? Bottom
            to top: is it a loose gadget, or a real system?
          </p>
          <p>
            Streak apps sit bottom-left — rewards, no method. Tutoring apps chase outcomes. Journals have heart but no
            structure. The top-right corner — a real, research-backed system that builds intrinsic identity — is empty.
            That's where we are, and it's the corner that lasts.
          </p>
        </div>
      </div>
    </section>
  )
}
