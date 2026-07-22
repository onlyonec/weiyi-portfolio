import businessModelSvg from "../../assets/goalgrid-pitch-business-model.svg"
import { useScrollReveal } from "../../hooks/useScrollReveal"

export function BusinessModelScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="business-model">
      <div className="reveal-scene__visual">
        <img
          src={businessModelSvg}
          alt="Illustrative revenue tiers: family subscription, coach seats, classroom license, and team or club plans"
        />
      </div>
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          How it makes money
        </h2>
        <div data-reveal className="scene__text">
          <p>
            Start with a family subscription. If the practice works, the same partner model opens coaches, classrooms,
            and teams.
          </p>
        </div>
      </div>
    </section>
  )
}
