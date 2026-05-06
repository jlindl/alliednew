import type { Metadata } from "next";
import { Nav } from "../../components/layout/Nav";
import { Footer } from "../../components/layout/Footer";
import { ServicesHero } from "../../components/services/ServicesHero";
import { Vault } from "../../components/services/Vault";
import { ConsultationCta } from "../../components/services/ConsultationCta";

export const metadata: Metadata = {
  title: "Services — Eighteen specialisms, one broker",
  description:
    "Allied writes commercial and personal insurance across eighteen specialisms — from contractor liability to corporate energy programmes.",
};

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <ServicesHero />
        <Vault />
        <ConsultationCta />
      </main>
      <Footer />
    </>
  );
}
