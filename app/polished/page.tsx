import type { Metadata } from "next";
import { Nav } from "../../components/layout/Nav";
import { Footer } from "../../components/layout/Footer";
import { PolishedHero } from "../../components/polished/PolishedHero";
import { BrandIntro } from "../../components/polished/BrandIntro";
import { CleanerTypes } from "../../components/polished/CleanerTypes";
import { WhatsIncluded } from "../../components/polished/WhatsIncluded";
import { WhyItMatters } from "../../components/polished/WhyItMatters";
import { PricingCta } from "../../components/polished/PricingCta";

export const metadata: Metadata = {
  title: "Polished Insurance — Specialist Cover for Cleaners",
  description:
    "Polished is Allied's specialist arm for the cleaning trade. Treatment risk, keyholder cover, same-day documents — backed by Zurich, written by brokers since 2004. From £120/year.",
};

export default function PolishedPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PolishedHero />
        <BrandIntro />
        <CleanerTypes />
        <WhatsIncluded />
        <WhyItMatters />
        <PricingCta />
      </main>
      <Footer />
    </>
  );
}
