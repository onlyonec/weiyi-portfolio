import { AskScene } from "./components/scenes/AskScene"
import { BusinessModelScene } from "./components/scenes/BusinessModelScene"
import { CompetitiveMatrixScene } from "./components/scenes/CompetitiveMatrixScene"
import { ExpansionScene } from "./components/scenes/ExpansionScene"
import { GrowthScene } from "./components/scenes/GrowthScene"
import { HeroScene } from "./components/scenes/HeroScene"
import { InsightScene } from "./components/scenes/InsightScene"
import { MarketScene } from "./components/scenes/MarketScene"
import { MoatScene } from "./components/scenes/MoatScene"
import { ProblemScene } from "./components/scenes/ProblemScene"
import { ProductScene } from "./components/scenes/ProductScene"
import { TeamScene } from "./components/scenes/TeamScene"
import { TractionScene } from "./components/scenes/TractionScene"
import { VisionScene } from "./components/scenes/VisionScene"
import { WhyNowScene } from "./components/scenes/WhyNowScene"

export function GoalGridPage() {
  return (
    <main className="goalgrid">
      <HeroScene />
      <ProblemScene />
      <WhyNowScene />
      <InsightScene />
      <ProductScene />
      <GrowthScene />
      <MoatScene />
      <CompetitiveMatrixScene />
      <MarketScene />
      <BusinessModelScene />
      <ExpansionScene />
      <TractionScene />
      <TeamScene />
      <AskScene />
      <VisionScene />
    </main>
  )
}
