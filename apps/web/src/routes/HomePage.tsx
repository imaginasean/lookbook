import { TopBar } from "@/features/public/TopBar"
import { HeroSection } from "@/features/public/HeroSection"
import { MarqueeBand } from "@/features/public/MarqueeBand"
import { CraftSection } from "@/features/public/CraftSection"
import { LookbookSection } from "@/features/public/LookbookSection"

export function HomePage() {
  return (
    <div className="editorial">
      <TopBar />
      <HeroSection />
      <MarqueeBand />
      <main>
        <CraftSection />
        <LookbookSection />
      </main>
    </div>
  )
}
