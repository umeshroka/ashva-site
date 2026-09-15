import shared from "@/styles/section.module.css";
import { GapRow } from "@/components/gap-row";
import { Reveal } from "@/components/reveal";
import styles from "./gap-section.module.css";

const PROBLEM_ROWS = [
  {
    index: "No. 1",
    heading: "The big firms.",
    body: "Enterprise methodology, enterprise budget. Months of scoping before anything gets built, layers of account managers between you and the work — and junior consultants delivering what the seniors sold.",
  },
  {
    index: "No. 2",
    heading: "The freelancers.",
    body: "Quick setup, no guardrails. Fast to deploy and slow to fix — no process mapping, no internal controls, no audit trail. And gone the moment you need ongoing support.",
  },
];

export function GapSection() {
  return (
    <section id="why" aria-labelledby="why-heading">
      <div className="wrap">
        <Reveal className={shared.kicker}>Why Ashva exists</Reveal>
        <Reveal
          as="h2"
          id="why-heading"
          delay={1}
          className={`${shared.h2} ${styles.heading}`}
        >
          The ERP market has a <span className={shared.serif}>gap</span> in
          the middle.
        </Reveal>

        <div className={styles.rows}>
          {PROBLEM_ROWS.map((row) => (
            <GapRow key={row.index} {...row} />
          ))}
          <Reveal className={`${styles.row} ${styles.answer}`}>
            <div className={styles.idx}>No. 3</div>
            <h3>Ashva.</h3>
            <p>
              <strong>Big Four rigour, founder-led delivery.</strong>{" "}
              Enterprise-grade thinking, right-sized for businesses with
              10–150 people — at a price that makes sense for where you are.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
