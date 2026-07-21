import tractionRoadmapSvg from "../../assets/goalgrid-pitch-traction-roadmap.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function TractionScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="traction">
      <div className="reveal-scene__visual">
        <img src={tractionRoadmapSvg} alt="18-month traction roadmap with 'you are here' marker" />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          Where we are
        </h2>
        <span data-reveal className="badge-live" style={{ marginBottom: "1rem" }}>
          Live today
        </span>
        <div data-reveal className="scene__text">
          <p>
            Let me be straight about where this is. <span className="illustrative-tag">illustrative plan</span>
          </p>
          <p>
            The product is implemented and being used by one family. It includes the daily ritual, review cadence, and
            partner model. The research foundation is done and documented.
          </p>
          <p>
            What's ahead is the funnel: open the paid family launch, add coach seats, and run one school pilot for the
            SEL story. This raise is to prove that funnel — not to build the thing from scratch.
          </p>
        </div>
      </div>
    </section>
  )
}
