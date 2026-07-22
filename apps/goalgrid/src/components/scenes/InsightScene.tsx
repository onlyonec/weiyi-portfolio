import { useScrollReveal } from "../../hooks/useScrollReveal"

export function InsightScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="insight">
      <div className="scene__inner">
        <div className="card callout-em" style={{ marginBottom: "var(--space-lg)" }}>
          <span className="strikethrough">Did I do it?</span>
          <span className="callout-em__arrow" aria-hidden="true">
            →
          </span>
          <span className="callout-em__accent">Did I do my best to&hellip;?</span>
        </div>
        <h2 data-reveal className="headline--sub">
          Score effort, not outcome. Aim for identity, not streaks.
        </h2>
        <div data-reveal className="scene__text">
          <p>
            That one word puts the score on effort — the only thing you fully control. A hard day you genuinely tried
            still counts.
          </p>
          <p className="scene__note">
            That's Self-Determination Theory: autonomy, competence, relatedness — the roots of motivation that lasts.
          </p>
        </div>
      </div>
    </section>
  )
}
