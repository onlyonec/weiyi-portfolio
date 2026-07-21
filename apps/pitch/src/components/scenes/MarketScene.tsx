import marketSizingSvg from "../../assets/goalgrid-pitch-market-sizing.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function MarketScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="market">
      <div className="reveal-scene__visual">
        <img
          src={marketSizingSvg}
          alt="Market sizing diagram: TAM/SAM/SOM concentric rings with illustrative figures"
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          How big
        </h2>
        <div data-reveal className="scene__text">
          <p>
            How big is the middle of that map? <span className="illustrative-tag">illustrative — to validate</span>
          </p>
          <p>
            The total: parenting and family apps, kids' social-emotional learning, and habit and wellness together —
            tens of billions of dollars and growing.
          </p>
          <p>
            What we can realistically serve: English-speaking families with kids eight to fifteen who already pay for
            enrichment. Our first beachhead in three years is a small slice of that. Small enough to win, big enough to
            matter.
          </p>
        </div>
      </div>
    </section>
  )
}
