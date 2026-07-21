import { useScrollReveal } from "../../hooks/useScrollReveal"

export function TeamScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="team">
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          Why us
        </h2>
        <div
          data-reveal
          style={{
            display: "flex",
            gap: "1.5rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: "2rem",
          }}
        >
          <div
            style={{
              flex: "1 1 200px",
              maxWidth: 280,
              padding: "1.5rem",
              borderRadius: 12,
              background: "var(--bg-elevated)",
              border: "1px solid var(--cell-border)",
              textAlign: "left",
            }}
          >
            <h3 style={{ fontSize: "1rem", color: "var(--accent-primary)", marginBottom: "0.5rem" }}>
              Product Engineering
            </h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-tertiary)", lineHeight: 1.6 }}>
              Took the concept from research to implementation and live personal use.
            </p>
          </div>
          <div
            style={{
              flex: "1 1 200px",
              maxWidth: 280,
              padding: "1.5rem",
              borderRadius: 12,
              background: "var(--bg-elevated)",
              border: "1px solid var(--cell-border)",
              textAlign: "left",
            }}
          >
            <h3 style={{ fontSize: "1rem", color: "var(--accent-primary)", marginBottom: "0.5rem" }}>Go-to-Market</h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-tertiary)", lineHeight: 1.6 }}>
              Capability to prove repeatable distribution and scale the funnel.
            </p>
          </div>
        </div>
        <div data-reveal className="scene__text" style={{ marginTop: "1.5rem" }}>
          <p>
            The team has already moved the concept from research into a working product. The next job is proving
            repeatable distribution.
          </p>
        </div>
      </div>
    </section>
  )
}
