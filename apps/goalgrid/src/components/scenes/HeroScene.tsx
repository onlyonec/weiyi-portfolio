import { DailyQuestionsVisual } from "../DailyQuestionsVisual"

export function HeroScene() {
  return (
    <section className="scene scene--full scene--hero" id="hero">
      <div className="scene--hero__bg">
        <DailyQuestionsVisual size="hero" />
      </div>
      <div className="scene__inner">
        <h1 className="headline">
          Rewards fade.
          <br />
          Identity lasts.
        </h1>
        <p className="subhead">
          The system that helps anyone become someone who works on their own goals — and makes it stick after the
          initial motivation fades.
        </p>
      </div>
      <div className="scroll-cue">Scroll</div>
    </section>
  )
}
