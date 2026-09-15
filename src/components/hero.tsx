import { QuoteTrigger } from "@/components/quote-trigger";
import buttons from "@/styles/buttons.module.css";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className="wrap" style={{ width: "100%" }}>
        <div className={styles.heroMeta}>
          <span>Odoo ERP Consultancy</span>
        </div>
        <h1 className={styles.h1}>
          We don&rsquo;t just implement Odoo.
          <br />
          We build it <span className={styles.accent}>right.</span>
        </h1>
        <div className={styles.subRow}>
          <p className={styles.sub}>
            ERP consulting with roots in{" "}
            <strong>global audit and enterprise finance</strong> — for
            growing businesses that need their systems done properly, not
            just done fast.
          </p>
          <div className={styles.actions}>
            <QuoteTrigger className={buttons.btnPrimary}>
              Start your project <span className={buttons.arr}>&rarr;</span>
            </QuoteTrigger>
            <a href="#why" className={buttons.btnGhost}>
              How we work &darr;
            </a>
          </div>
        </div>
        <hr className={styles.rule} />
      </div>
    </header>
  );
}
