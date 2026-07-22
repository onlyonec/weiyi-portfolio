import { useScrollReveal } from "../../hooks/useScrollReveal"

export function AskScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="ask">
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          The ask
        </h2>
        <div className="ask-box">
          <span className="stat-label">Illustrative pre-seed</span>
          <div className="stat-figure">~$1.5M</div>
          <span className="illustrative-tag" style={{ marginTop: "var(--space-sm)" }}>
            to validate
          </span>
        </div>
        <div className="pill-grid">
          {["Individual subscription funnel", "Accountability pair tiers", "Growth channels"].map((bucket) => (
            <span key={bucket} className="tag-pill">
              {bucket}
            </span>
          ))}
        </div>
        <div data-reveal className="scene__text" style={{ marginTop: "var(--space-lg)" }}>
          <p>
            Eighteen months to turn the beta into a measured family funnel, add the first coach seats, and run one
            school pilot. We are funding distribution — not a science project.
          </p>
        </div>
      </div>
    </section>
  )
}
