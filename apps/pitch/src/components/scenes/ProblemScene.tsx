import problemSvg from "../../assets/goalgrid-pitch-problem.svg"
import { useStickyScene } from "../../hooks/useStickyScene"

export function ProblemScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="problem">
      <div className="sticky-scene__visual">
        <img
          src={problemSvg}
          alt="Two motivation curves: extrinsic motivation spikes then collapses, identity-based motivation stays durable"
        />
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>The chart that died</h3>
          <div className="scene__text">
            <p>
              Every parent tries the reward chart. A sticker for reading, screen time for chores. And it works — for a
              while.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>Then you stop the reward, and the behaviour stops with it. Faster than before you started.</p>
            <p>The problem isn't your kid. It's that we've been buying behaviour instead of building it.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
