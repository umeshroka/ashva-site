import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { GapSection } from "@/components/gap-section";
import { Manifesto } from "@/components/manifesto";
import { ServicesSection } from "@/components/services-section";
import { ApproachSection } from "@/components/approach-section";
import { StatsBand } from "@/components/stats-band";
import { WorkSection } from "@/components/work-section";
import { QuoteCta } from "@/components/quote-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <GapSection />
        <Manifesto />
        <ServicesSection />
        <ApproachSection />
        <StatsBand />
        <WorkSection />
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
