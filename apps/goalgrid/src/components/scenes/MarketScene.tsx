import marketSizingSvg from "../../assets/goalgrid-pitch-market-sizing.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function MarketScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="market">
      <div className="reveal-scene__visual">
        <img
          src={marketSizingSvg}
          alt="Illustrative market sizing diagram: TAM/SAM/SOM concentric rings with figures to validate"
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          How big
        </h2>
        <div data-reveal className="scene__text">
          <p>
            The numbers are placeholders. Start with a narrow family beachhead; earn the right to expand from there.
          </p>
        </div>
      </div>
    </section>
  )
}
