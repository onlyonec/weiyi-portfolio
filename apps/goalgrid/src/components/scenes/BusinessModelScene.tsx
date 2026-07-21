import businessModelSvg from "../../assets/goalgrid-pitch-business-model.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function BusinessModelScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="business-model">
      <div className="reveal-scene__visual">
        <img
          src={businessModelSvg}
          alt="Revenue tiers: Individual subscription, Accountability pairs, Group plans, Coach/classroom licenses"
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          How it makes money
        </h2>
        <div data-reveal className="scene__text">
          <p>
            We start with the simplest possible model: an individual subscription.
            <span className="illustrative-tag">illustrative: ~$79/yr</span>
          </p>
          <p>
            One person, one price, access to the full daily check-in, weekly review, and streak tracking. That's the
            wedge — a clean consumer product we can run and measure independently.
          </p>
          <p>
            The tiers above it — accountability pairs, group plans, coach licenses — all reuse the same product. We
            don't need a new build to grow revenue; we need the same core practice pointed at more configurations of the
            people who already do this work. The partner model, already built, lets one person witness another's
            practice without any product change.
          </p>
        </div>
      </div>
    </section>
  )
}
