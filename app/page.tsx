import ArchPreviewSection from "@/components/sections/ArchPreviewSection";
import BottomCTA from "@/components/sections/BottomCTA";
import FootprintSection from "@/components/sections/FootprintSection";
import Hero from "@/components/sections/Hero";
import InsightsSection from "@/components/sections/InsightsSection";
import IndustriesTeaser from "@/components/sections/IndustriesTeaser";
import OutcomesSection from "@/components/sections/OutcomesSection";
import ProblemSection from "@/components/sections/ProblemSection";
import QuoteSection from "@/components/sections/QuoteSection";
import SecuritySection from "@/components/sections/SecuritySection";
import SolutionsTeaser from "@/components/sections/SolutionsTeaser";
import TrustStrip from "@/components/sections/TrustStrip";
import WorkloadPlacementSection from "@/components/sections/WorkloadPlacementSection";
import WhyRackoSection from "@/components/sections/WhyRackoSection";

export const metadata = {
  title: "Racko | Infrastructure as a Solution for Enterprise Workloads",
  description:
    "Racko delivers bare metal, VPS, private cloud, GPU-ready infrastructure, hybrid cloud migration, AI infrastructure, and managed operations across Mumbai, Noida, and Chennai.",
};

export default function HomePage() {
  return (
    <>
      <Hero bgImage="/images/racko-server.png" />
      <TrustStrip />
      <ProblemSection />
      <FootprintSection />
      <WhyRackoSection />
      <SolutionsTeaser bgImage="/images/solutions-bg.png" />
      <WorkloadPlacementSection />
      <OutcomesSection bgImage="/images/outcomes-bg.png" />
      <IndustriesTeaser />
      <ArchPreviewSection />
      <SecuritySection />
      <QuoteSection />
      <InsightsSection />
      <BottomCTA />
    </>
  );
}
