import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/sections/Hero";
import { TrustBar } from "../components/sections/TrustBar";
import { IndustryReel } from "../components/sections/IndustryReel";
import { Approach } from "../components/sections/Approach";
import { Stats } from "../components/sections/Stats";
import { ClaimsPromise } from "../components/sections/ClaimsPromise";
import { RenewalForm } from "../components/sections/RenewalForm";
import { FinalCta } from "../components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <div className="relative z-10 bg-paper">
          <TrustBar />
          <IndustryReel />
          <Approach />
          <Stats />
          <ClaimsPromise />
          <RenewalForm />
          <FinalCta />
        </div>
      </main>
      <Footer />
    </>
  );
}
