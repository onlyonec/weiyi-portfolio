import competitiveMatrixSvg from "../../assets/goalgrid-pitch-competitive-matrix.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function CompetitiveMatrixScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="competitive">
      <div className="reveal-scene__visual">
        <img
          src={competitiveMatrixSvg}
          alt="Illustrative competitive 2x2 matrix: extrinsic rewards versus intrinsic identity on one axis, gadget versus real system on the other. GoalGrid is shown in the top-right quadrant."
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          A different bet
        </h2>
        <div data-reveal className="scene__text">
          <p>
            This map is a hypothesis. We see most tools chasing rewards or outcomes; GoalGrid aims for the open corner —
            daily effort, intrinsic motivation, and a research-backed method.
          </p>
        </div>
      </div>
    </section>
  )
}
