import { useScrollReveal } from "../../hooks/useScrollReveal"

export function TeamScene() {
  const scrollRef = useScrollReveal<HTMLElement>()

  return (
    <section ref={scrollRef} className="reveal-scene" id="team">
      <div className="scene__inner">
        <h2 data-reveal className="headline--sub">
          Why us
        </h2>
        <div data-reveal className="card-grid">
          <div className="card card--capability">
            <h3 className="card__heading">Product Engineering</h3>
            <p className="card__body">Took the concept from research to implementation and live personal use.</p>
          </div>
          <div className="card card--capability">
            <h3 className="card__heading">Go-to-Market</h3>
            <p className="card__body">Find repeatable ways to reach the right users.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
