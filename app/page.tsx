"use client";

import { useAppSelector } from "@/store/hook";

import Background from "./Background";
import Welcome from "@/components/Welcome";
import AIbillionLabs from "@/components/AIbillionLabs";
import AdvancedFusionModels from "@/components/AdvancedFusionModels";
import MAAFramework from "@/components/MAAFramework";
import HowItWorks from "@/components/HowItWorks";
import OurJourney from "@/components/OurJourney";
import Features from "@/components/Features";
import CoreValues from "@/components/CoreValues";
import BeforeJourney from "@/components/BeforeJourney";
import GalaxyBackground from "./BackgroundPhone";
import LoadingScreen from "@/components/LoadingScreen";
import FeaturesWrapper from "@/components/FeaturesWrapper";
import WelcomeWrapper from "@/components/WelcomeWrapper";
import PinnedOurJourney from "@/components/PinnedOurJourney";
import OurJourneySection from "@/components/OurJourneySection";
import OurJourneyWrapper from "@/components/OurJourneyWrapper";

export default function Home() {
  const loading = useAppSelector((state) => state.loading);

  return (
    <>
      <LoadingScreen visible={loading} />
      <main className="relative min-h-screen text-white">
        {/* 🌌 Background 3D Animation */}
        <Background />

        {/* 🌈 Content Overlay */}
        <div id="overlay" className="relative z-10">
          <section className="min-h-screen flex items-center justify-center">
            <WelcomeWrapper />
          </section>

          <section className="h-full max-w-7xl mx-auto flex items-center justify-center">
            <AIbillionLabs />
          </section>

          <section className="h-full mt-10 max-w-7xl mx-auto flex items-center justify-center">
            <AdvancedFusionModels />
          </section>

          <section className="min-h-screen flex items-center justify-center">
            <MAAFramework />
          </section>

          <section className="min-h-screen flex items-center justify-center">
            <Features />
          </section>

          <section>
            <OurJourneySection />
          </section>

          <section className="min-h-screen flex items-center justify-center">
            <CoreValues />
          </section>
        </div>
      </main>
    </>
  );
}
