import { CaseStudyCards } from "@/components/case-study-cards";
import { Reveal } from "@/components/reveal";
import shared from "@/styles/section.module.css";
import styles from "./work-section.module.css";

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="wrap">
        <Reveal className={shared.kicker}>Our work</Reveal>
        <Reveal as="h2" id="work-heading" delay={1} className={shared.h2}>
          Proof, not <span className={shared.serif}>promises.</span>
        </Reveal>
        <Reveal as="p" delay={2} className={styles.body}>
          Two businesses. Two very different starting points. Both now run on
          one system.
        </Reveal>
        <CaseStudyCards />
      </div>
    </section>
  );
}
