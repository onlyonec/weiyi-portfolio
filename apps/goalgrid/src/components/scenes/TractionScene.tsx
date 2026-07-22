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
          <p>The product is live and used by one family. Next we prove that people will pay and keep using it.</p>
        </div>
      </div>
    </section>
  )
}
