import { Reveal } from "@/components/reveal";
import styles from "./stats-band.module.css";

const STATS = [
  {
    prefix: "15",
    accent: "+",
    label: "Years across audit, consulting & enterprise ERP",
  },
  {
    prefix: "Big ",
    accent: "4",
    label: "EY & Deloitte heritage",
  },
  {
    prefix: "SAP · Oracle · ",
    accent: "Odoo",
    label: "Hands-on across every major ERP platform",
    small: true,
  },
  {
    prefix: "10–",
    accent: "150",
    label: "The team size we right-size for",
  },
];

const DELAYS = [0, 1, 2, 3] as const;

export function StatsBand() {
  return (
    <div className={styles.band}>
      <div className={styles.grid}>
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={DELAYS[i]} className={styles.cell}>
            <div
              className={
                stat.small ? `${styles.number} ${styles.small}` : styles.number
              }
            >
              {stat.prefix}
              <em>{stat.accent}</em>
            </div>
            <div className={styles.label}>{stat.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
