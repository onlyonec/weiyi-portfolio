import { useState } from "react"

export function AskScene() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section className={`scene ask-scene ${expanded ? "ask-scene--expanded" : "ask-scene--collapsed"}`} id="ask">
      <div className="scene__inner">
        <button
          type="button"
          className="ask-toggle"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="ask-content"
        >
          <span className="ask-toggle__line" />
          <span className="ask-toggle__label">
            <span className="ask-toggle__icon">{expanded ? "–" : "+"}</span>
            The ask
          </span>
        </button>

        {expanded && (
          <div id="ask-content" className="ask-content">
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
            <div className="scene__text" style={{ marginTop: "var(--space-lg)" }}>
              <p>
                Eighteen months to turn the beta into a measured family funnel, add the first coach seats, and run one
                school pilot. We are funding distribution — not a science project.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
