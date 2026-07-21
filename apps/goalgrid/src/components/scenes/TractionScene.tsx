import tractionRoadmapSvg from "../../assets/goalgrid-pitch-traction-roadmap.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function TractionScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="traction">
      <div className="reveal-scene__visual">
        <img src={tractionRoadmapSvg} alt="18-month illustrative roadmap with current launch and planned milestones" />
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
            The product is implemented and being used by me and my family. It includes the daily check-in, the
            ten-circle effort scale, weekly review, streak tracking, and the partner model. The research foundation is
            documented in the design references.
          </p>
          <p>
            What's ahead is the funnel: open the individual subscription, and build repeatable channels to reach people
            who already invest in their own growth. This raise is to prove that funnel — not to build the product from
            scratch.
          </p>
        </div>
      </div>
    </section>
  )
}
