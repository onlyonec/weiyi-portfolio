import { useScrollReveal } from "../../hooks/useScrollReveal"

export function WhyNowScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="why-now">
      <div className="reveal-scene__visual">
        <div className="scene__inner">
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            {["Streak apps", "Goal-setting courses", "Journaling tools", "Self-improvement programs"].map((label) => (
              <div
                key={label}
                style={{
                  padding: "0.75rem 1.25rem",
                  borderRadius: 8,
                  background: "var(--cell-bg)",
                  border: "1px solid var(--cell-border)",
                  fontSize: "0.875rem",
                  color: "var(--text-tertiary)",
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <div
            style={{
              margin: "1.5rem auto",
              width: 60,
              height: 2,
              background: "var(--accent-primary)",
              opacity: 0.5,
            }}
          />
          <div
            style={{
              padding: "1rem 2rem",
              borderRadius: 8,
              background: "var(--accent-glow)",
              border: "2px dashed rgba(245, 158, 11, 0.3)",
              fontSize: "1rem",
              fontWeight: 600,
              color: "var(--accent-primary)",
              textAlign: "center",
            }}
          >
            Nobody builds the durable middle — <em>identity</em>
          </div>
        </div>
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          An entire category is built on motivation that doesn't last
        </h2>
        <div data-reveal className="scene__text">
          <p>
            Look at what's available today. Streak apps gamify consistency but stop working the moment you break the
            streak. Goal-setting courses sell plans, not daily practice. Journals offer reflection but no method.
            Programs depend on paid coaching to sustain.
          </p>
          <p>
            Every one of them either sells a reward, an outcome, or a blueprint without a way to sustain the work.
            Nobody is building the thing in the middle — daily structured effort that becomes identity. That gap is the
            opportunity, open right now while the whole category doubles down on gamification and content.
          </p>
        </div>
      </div>
    </section>
  )
}
