import businessModelSvg from "../../assets/goalgrid-pitch-business-model.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function BusinessModelScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="business-model">
      <div className="reveal-scene__visual">
        <img
          src={businessModelSvg}
          alt="Revenue tiers: Family subscription, Coach seats, Classroom license, Team/club"
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          How it makes money
        </h2>
        <div data-reveal className="scene__text">
          <p>
            We start with the simplest possible model: a family subscription.
            <span className="illustrative-tag">illustrative: ~$79/yr</span>
          </p>
          <p>
            One household, one price, everyone's grid included. That's the wedge — a clean consumer business we can run
            and measure on its own.
          </p>
          <p>
            The tiers above it — coach seats, classroom licenses, team plans — all reuse the same product. We don't need
            a new build to grow the revenue; we need the same app pointed at more of the people who already do this
            work.
          </p>
        </div>
      </div>
    </section>
  )
}
