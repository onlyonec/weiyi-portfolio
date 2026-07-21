import competitiveMatrixSvg from "../../assets/goalgrid-pitch-competitive-matrix.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function CompetitiveMatrixScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="competitive">
      <div className="reveal-scene__visual">
        <img
          src={competitiveMatrixSvg}
          alt="Competitive 2x2 matrix: extrinsic rewards vs intrinsic identity on one axis, gadget vs real system on the other. GoalGrid alone in the top-right quadrant."
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          Different by design
        </h2>
        <div data-reveal className="scene__text">
          <p>
            Put the whole category on two axes. Left to right: does it rely on external rewards, or on genuine personal
            motivation? Bottom to top: is it a loose gadget, or a real method?
          </p>
          <p>
            Streak apps sit bottom-left — rewards, no method. Goal-setting courses are top-left — a plan without daily
            structure. Journals have heart but no feedback loop. The top-right corner — a real method that builds
            intrinsic identity through daily practice — is empty. That's where we sit, and it's the corner that lasts.
          </p>
        </div>
      </div>
    </section>
  )
}
