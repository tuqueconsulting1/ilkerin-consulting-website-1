import type { Metadata } from "next";
import { CoinScene } from "@/components/motion/coin-scene";
import { MockHomeSections } from "../mock-home-sections";

// Mock of the home page with animation, for the owner to try. Not linked, not in the sitemap,
// not indexed. Same content as the real home page; motion styles are in globals.css ("Motion").
export const metadata: Metadata = {
  title: "Home page with animation (mock)",
  robots: { index: false, follow: false },
};

export default function AnimatedHomeMock() {
  return (
    <>
      {/* Hero: the coin video, scrubbed by scroll. Each scroll moves the coin past its next obstacle
             and brings in one piece of the home page: the heading, "trusted navigator", the four
             capabilities, then the free consultation. Replaces the hero, services and CTA sections. */}
      <CoinScene />
      <MockHomeSections />
    </>
  );
}
