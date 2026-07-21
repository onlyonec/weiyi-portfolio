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
            Who needs this? The market segments are broad but distinct.
            <span className="illustrative-tag">to validate</span>
          </p>
          <p>
            Adults making and breaking resolutions every year — about half the population, across every demographic.
            Self-directed individuals who already track their habits. Families who want to practice values together.
            Coaches and mentors looking for a lightweight accountability tool for their clients.
          </p>
          <p>
            The total market spans habit, wellness, coaching, and personal development — tens of billions and growing.
            What we can realistically serve starts narrow: English-speaking, online adults who already invest in their
            own development. Narrow enough to reach, wide enough to build a business on.
          </p>
        </div>
      </div>
    </section>
  )
}
