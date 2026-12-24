import { QuoteTrigger } from "@/components/quote-trigger";
import { Reveal } from "@/components/reveal";
import shared from "@/styles/section.module.css";
import buttons from "@/styles/buttons.module.css";
import styles from "./quote-cta.module.css";

// `lead` is an optional line above the heading, used by the case studies to
// tie the call to action back to the story just told.
export function QuoteCta({ lead }: { lead?: string }) {
  return (
    <section id="quote" className={styles.cta} aria-labelledby="quote-heading">
      <Reveal className={`${shared.kicker} ${styles.kicker}`}>
        Start here
      </Reveal>
      {lead && (
        <Reveal as="p" delay={1} className={styles.lead}>
          {lead}
        </Reveal>
      )}
      <Reveal
        as="h2"
        delay={1}
        id="quote-heading"
        className={`${shared.h2} ${styles.heading}`}
      >
        Let&rsquo;s build it{" "}
        <span className={`${shared.serif} ${styles.accent}`}>right.</span>
      </Reveal>
      <Reveal as="p" delay={2} className={styles.body}>
        Tell us about your project in a few quick questions — we&rsquo;ll come
        back with a clear scope, an honest timeline, and a fixed quote.
      </Reveal>
      <Reveal delay={3}>
        <QuoteTrigger className={`${buttons.btnPrimary} ${styles.button}`}>
          Get a free consultation <span className={buttons.arr}>&rarr;</span>
        </QuoteTrigger>
      </Reveal>
      <Reveal delay={3} className={styles.micro}>
        No commitments · Usually back within 24 hours
      </Reveal>
    </section>
  );
}
