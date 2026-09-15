import { Reveal } from "@/components/reveal";
import styles from "./manifesto.module.css";

export function Manifesto() {
  return (
    <section className={styles.manifesto}>
      <figure>
        <Reveal as="blockquote" className={styles.quote}>
          &ldquo;An ERP should mirror how your business{" "}
          <span className={styles.highlight}>actually works</span> — not
          force your business to mirror the software.&rdquo;
        </Reveal>
        <Reveal as="figcaption" delay={1} className={styles.caption}>
          The principle behind every Ashva project
        </Reveal>
      </figure>
    </section>
  );
}
