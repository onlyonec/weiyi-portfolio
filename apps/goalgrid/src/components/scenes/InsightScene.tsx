import { useScrollReveal } from "../../hooks/useScrollReveal"

export function InsightScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="insight">
      <div className="scene__inner">
        <div
          style={{
            marginBottom: "2rem",
            padding: "1rem 2rem",
            borderRadius: 12,
            background: "var(--bg-elevated)",
            border: "1px solid var(--cell-border)",
            fontSize: "1.5rem",
            fontWeight: 700,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          <span style={{ textDecoration: "line-through", color: "var(--text-muted)", marginRight: "0.75rem" }}>
            Did I do it?
          </span>
          <span style={{ color: "var(--accent-primary)" }}>Did I do my best to&hellip;?</span>
        </div>
        <h2 data-reveal className="headline--sub">
          Score effort, not outcome. Aim for identity, not streaks.
        </h2>
        <div data-reveal className="scene__text">
          <p>
            Here's the whole insight, and it's small. Stop asking yourself "did you do it?" Ask "did I do my best to?"
          </p>
          <p>
            That one word change puts the score on effort — the only thing you fully control. A hard day where you
            genuinely tried is a good score. And when you score your own effort every day, something shifts: you stop
            chasing outcomes and start seeing yourself as someone who shows up. That identity is the engine that keeps
            running after the motivation fades.
          </p>
          <p>
            Self-Determination Theory — one of the most well-supported frameworks in behavioural science — shows that
            intrinsic motivation grows when people feel autonomous, competent, and connected. Scoring your own effort,
            on your own questions, in your own rhythm — that structure feeds all three.
          </p>
        </div>
      </div>
    </section>
  )
}
