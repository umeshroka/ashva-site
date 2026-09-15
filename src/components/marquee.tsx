import styles from "./marquee.module.css";

const ITEMS = [
  "Odoo Implementation",
  "Customisation & Integration",
  "Training & Support",
  "Website Development",
  "Process Mapping",
  "Internal Controls",
];

// Decorative only — duplicated text would read as keyword stuffing to
// screen readers and crawlers, so the whole band is aria-hidden.
export function Marquee() {
  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.track}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
