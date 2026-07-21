import { useScrollReveal } from "../../hooks/useScrollReveal"

export function WhyNowScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="why-now">
      <div className="reveal-scene__visual">
        <div className="scene__inner">
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            {["Streak apps", "Reward charts", "Tutoring / EdTech", "Journals"].map((label) => (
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
          An entire category is built on the thing that doesn't last
        </h2>
        <div data-reveal className="scene__text">
          <p>
            Look at what parents can buy today. Streak apps. Sticker-chart apps. Tutoring apps that chase grades.
            Journals with no method.
          </p>
          <p>
            Every one of them either sells a reward or sells an outcome. Nobody is building the durable thing in the
            middle — the identity. That gap is the opportunity, and it's open right now, while the whole category
            doubles down on gamification.
          </p>
        </div>
      </div>
    </section>
  )
}
