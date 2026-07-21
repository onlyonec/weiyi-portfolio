import problemSvg from "../../assets/goalgrid-pitch-problem.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function ProblemScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="problem">
      <div className="sticky-scene__visual">
        <img
          src={problemSvg}
          alt="A motivation curve: initial enthusiasm rises then fades without structure, contrasting with the durable effort that comes from daily practice"
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>The resolution gap</h3>
          <div className="scene__text">
            <p>
              Think about the last New Year's resolution you actually kept. Most fade somewhere between February and
              March. Not because you didn't care — because initial motivation always runs out before a habit forms.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              A study of 1,066 people who made New Year's resolutions found that about 55% maintained approach-oriented
              resolutions at one year with structured support — but without a system, most fell off within weeks.
            </p>
            <p>
              The problem isn't that you don't know what matters. It's that no one ever taught you a method to sustain
              the doing.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
