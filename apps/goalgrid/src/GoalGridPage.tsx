import { AskScene } from "./components/scenes/AskScene"
import { BusinessModelScene } from "./components/scenes/BusinessModelScene"
import { CompetitiveMatrixScene } from "./components/scenes/CompetitiveMatrixScene"
import { HeroScene } from "./components/scenes/HeroScene"
import { InsightScene } from "./components/scenes/InsightScene"
import { MarketScene } from "./components/scenes/MarketScene"
import { MoatScene } from "./components/scenes/MoatScene"
import { ProblemScene } from "./components/scenes/ProblemScene"
import { ProductScene } from "./components/scenes/ProductScene"
import { TeamScene } from "./components/scenes/TeamScene"
import { TractionScene } from "./components/scenes/TractionScene"
import { VisionScene } from "./components/scenes/VisionScene"

export function GoalGridPage() {
  return (
    <main id="main-content" className="goalgrid" tabIndex={-1}>
      <HeroScene />
      <ProblemScene />
      <InsightScene />
      <ProductScene />
      <MoatScene />
      <CompetitiveMatrixScene />
      <MarketScene />
      <BusinessModelScene />
      <TractionScene />
      <TeamScene />
      <AskScene />
      <VisionScene />
    </main>
  )
}
