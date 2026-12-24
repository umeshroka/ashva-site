import type { Metadata } from "next";
import { CaseStudyCards } from "@/components/case-study-cards";
import { Footer } from "@/components/footer";
import { QuoteCta } from "@/components/quote-cta";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/lib/page-metadata";
import shared from "@/styles/section.module.css";
import styles from "./case-studies.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Case studies",
  description:
    "Two businesses. Two very different starting points. Both now run on one system.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.intro}>
          <div className="wrap">
            <p className={shared.kicker}>Our work</p>
            <h1 className={styles.h1}>
              Proof, not <span className={shared.serif}>promises.</span>
            </h1>
            <p className={`${styles.lede} ${styles.indexLede}`}>
              Two businesses. Two very different starting points. Both now run
              on one system.
            </p>
            <CaseStudyCards headingLevel="h2" />
          </div>
        </section>
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
