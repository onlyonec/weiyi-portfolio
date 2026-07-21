import { useScrollReveal } from "../../hooks/useScrollReveal"

export function AskScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="ask">
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          The ask
        </h2>
        <div
          style={{
            margin: "2rem auto",
            padding: "2rem",
            borderRadius: 16,
            background: "var(--accent-glow)",
            border: "1px solid rgba(245, 158, 11, 0.3)",
            maxWidth: 400,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Illustrative pre-seed
          </span>
          <div
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--accent-primary)",
              marginTop: "0.5rem",
            }}
          >
            ~$1.5M
          </div>
          <span className="illustrative-tag" style={{ marginTop: "0.5rem" }}>
            to validate
          </span>
        </div>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {["Paid family funnel", "Coach seats", "School pilot"].map((bucket) => (
            <div
              key={bucket}
              style={{
                padding: "0.75rem 1.25rem",
                borderRadius: 8,
                background: "var(--bg-elevated)",
                border: "1px solid var(--cell-border)",
                fontSize: "0.875rem",
                color: "var(--text-secondary)",
              }}
            >
              {bucket}
            </div>
          ))}
        </div>
        <div data-reveal className="scene__text" style={{ marginTop: "2rem" }}>
          <p>
            It buys eighteen months to do three things: convert the beta into a paying family funnel we can measure,
            turn on the first coach seats, and run one real school pilot so the SEL expansion is evidence, not a slide.
          </p>
          <p>
            We're not asking you to fund a science project. We're asking you to fund distribution for something that
            already works.
          </p>
        </div>
      </div>
    </section>
  )
}
