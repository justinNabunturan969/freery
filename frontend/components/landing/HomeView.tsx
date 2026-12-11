"use client";

import { ClosingCta } from "@/components/landing/ClosingCta";
import { Faq } from "@/components/landing/Faq";
import { FeatureCards } from "@/components/landing/FeatureCards";
import { Hero } from "@/components/landing/Hero";
import { HighlightsStrip } from "@/components/landing/HighlightsStrip";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { RoleCards } from "@/components/landing/RoleCards";
import { StationsSection } from "@/components/stations/StationsSection";
import { FerriesSection } from "@/components/tracking/FerriesSection";
import { useFerryTracking } from "@/components/tracking/useFerryTracking";

/**
 * The one page.
 *
 * Everything the site has to say is on this page, and the bar at the top
 * moves the reader from one part of it to another.
 *
 * The live data is read once here and handed to the sections that show it,
 * so the hero, the board and the station details always agree with each
 * other while the ferries move.
 *
 */
export function HomeView() {
  const tracking = useFerryTracking();
  const stationCount = tracking.stations.length;

  return (
    <>
      <Hero
        stations={tracking.stations}
        views={tracking.views}
        servedAt={tracking.servedAt}
        loading={tracking.isLoading}
      />
      <HighlightsStrip stationCount={stationCount} />
      <FeatureCards />
      <FerriesSection {...tracking} />
      <StationsSection {...tracking} />
      <HowItWorks />
      <RoleCards />
      <Faq />
      <ClosingCta />
    </>
  );
}
