import { Suspense } from "react";
import { HeroSection } from "@/components/HeroSection";
import { DiscoverySection } from "@/components/DiscoverySection";
import { RoiCalculator } from "@/components/RoiCalculator";
import { LiveLabDemo } from "@/components/LiveLabDemo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { EcosystemMap } from "@/components/EcosystemMap";
import { GlobalPresence } from "@/components/GlobalPresence";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

export default function Home() {
  return (
    <div className="min-h-screen bg-obsidian">
      <HeroSection />
      <DiscoverySection />
      <Suspense fallback={<LoadingSkeleton variant="calculator" />}>
        <RoiCalculator />
      </Suspense>
      <LiveLabDemo />
      <BeforeAfter />
      <EcosystemMap />
      <Suspense fallback={<LoadingSkeleton variant="globe" />}>
        <GlobalPresence />
      </Suspense>
      {/* Additional sections will go here */}
    </div>
  );
}
