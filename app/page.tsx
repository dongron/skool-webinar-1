import { BenefitsSection } from "@/app/components/bootcamp/BenefitsSection";
import { BootcampFooter } from "@/app/components/bootcamp/BootcampFooter";
import { CtaPanel } from "@/app/components/bootcamp/CtaPanel";
import { DaysSection } from "@/app/components/bootcamp/DaysSection";
import { GrainOverlay } from "@/app/components/bootcamp/GrainOverlay";
import { HeroPanel } from "@/app/components/bootcamp/HeroPanel";
import { TopNav } from "@/app/components/bootcamp/TopNav";

export default function Home() {
  return (
    <div className="bg-background-dark text-white font-display antialiased selection:bg-primary selection:text-white">
      <GrainOverlay />
      <TopNav />

      <main className="relative flex min-h-screen flex-col lg:flex-row">
        <HeroPanel />

        <DaysSection />
      </main>

      <div className="mx-auto w-full max-w-3xl px-4 pb-20 sm:px-8">
        <BenefitsSection />
        <CtaPanel />
        <BootcampFooter />
      </div>
    </div>
  );
}
