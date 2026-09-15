import { QuoteTrigger } from "@/components/quote-trigger";
import { Reveal } from "@/components/reveal";
import { SERVICES } from "@/lib/services-data";
import shared from "@/styles/section.module.css";
import styles from "./services-section.module.css";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading">
      <div className="wrap">
        <Reveal className={shared.kicker}>What we do</Reveal>
        <Reveal
          as="h2"
          id="services-heading"
          delay={1}
          className={`${shared.h2} ${styles.heading}`}
        >
          Four ways we can <span className={shared.serif}>help.</span>
        </Reveal>
        <Reveal as="p" delay={2} className={styles.odooNote}>
          New to Odoo? The platform&rsquo;s own site has demos, videos, and
          full module walkthroughs —{" "}
          <a href="https://www.odoo.com" target="_blank" rel="noopener">
            explore odoo.com&nbsp;&#8599;
          </a>
          . We&rsquo;re the ones who make it work for{" "}
          <em className={styles.emphasis}>your</em> business.
        </Reveal>

        <Reveal delay={2} className={styles.rows}>
          {SERVICES.map((service) => (
            <QuoteTrigger key={service.index} className={styles.row}>
              <span className={styles.bg} />
              <span className={styles.inner}>
                <span className={styles.idx}>{service.index}</span>
                <span className={styles.name}>{service.name}</span>
                <span className={styles.tag}>
                  {service.tag} <span className={styles.arr}>&rarr;</span>
                </span>
              </span>
            </QuoteTrigger>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
