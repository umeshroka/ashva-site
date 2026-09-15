import { Reveal } from "@/components/reveal";
import shared from "@/styles/section.module.css";
import styles from "./approach-section.module.css";

const PRINCIPLES = [
  {
    num: "01",
    title: "We start from your processes",
    body: "Before any configuration, we map how your business actually works — then design Odoo around it. Not the other way around.",
  },
  {
    num: "02",
    title: "We build in controls",
    body: "Coming from audit, internal controls are second nature. Approval flows, segregation of duties, and audit trails — baked in from day one, not bolted on after.",
  },
  {
    num: "03",
    title: "We train role by role",
    body: "Your team learns exactly what they need to do their jobs. No overwhelming full-system walkthroughs — targeted, practical, role-specific training.",
  },
  {
    num: "04",
    title: "We stay after go-live",
    body: "Launch is not the finish line. We remain available for support, refinements, and growth — so you're never left managing alone.",
  },
];

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-heading">
      <div className="wrap">
        <div className={styles.cols}>
          <div className={styles.left}>
            <Reveal className={shared.kicker}>The Ashva difference</Reveal>
            <Reveal as="h2" delay={1} id="approach-heading" className={shared.h2}>
              Enterprise-grade thinking.{" "}
              <span className={shared.serif}>Without</span> the enterprise
              price tag.
            </Reveal>
            <Reveal as="p" delay={2} className={styles.leftBody}>
              Fifteen-plus years across EY, Deloitte, and global enterprise —
              plus the experience of running a business firsthand. You get
              someone who understands both the methodology and the reality.
            </Reveal>
            <Reveal delay={3} className={styles.founderStrip}>
              <b>Founder-led</b>
              <span>EY · Deloitte · Enterprise · Owner-operator</span>
            </Reveal>
          </div>
          <div className={styles.right}>
            {PRINCIPLES.map((principle) => (
              <Reveal key={principle.num} className={styles.principle}>
                <div className={styles.num}>{principle.num}</div>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
