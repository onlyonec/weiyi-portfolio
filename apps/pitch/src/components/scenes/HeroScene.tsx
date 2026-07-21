import { GoalGrid } from "../GoalGrid"

const cells = Array.from({ length: 16 }, (_, i) => ({
  id: `hero-cell-${i}`,
  score: Math.random() > 0.5 ? Math.floor(Math.random() * 10) + 1 : undefined,
}))

export function HeroScene() {
  return (
    <section className="scene scene--full scene--hero" id="hero">
      <GoalGrid cells={cells} mode="scatter" ariaLabel="GoalGrid scoring grid assembling" />
      <div className="scene__inner">
        <h1 className="headline">
          Rewards fade.
          <br />
          Identity lasts.
        </h1>
        <p className="subhead">
          GoalGrid helps a kid become someone who works on their goals — and makes it stick after the stickers stop.
        </p>
      </div>
      <div className="scroll-cue">Scroll</div>
    </section>
  )
}
