import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { CASE_STUDIES } from "@/lib/case-studies-data";
import styles from "./case-study-cards.module.css";

// `headingLevel` keeps the outline valid: the cards sit under an h2 on the
// homepage, but directly under the h1 on /case-studies.
export function CaseStudyCards({
  headingLevel: Heading = "h3",
}: {
  headingLevel?: "h2" | "h3";
}) {
  return (
    <div className={styles.grid}>
      {CASE_STUDIES.map((study, i) => (
        <Reveal key={study.slug} delay={i % 2 === 0 ? 0 : 1}>
          <Link href={`/case-studies/${study.slug}`} className={styles.card}>
            <span className={styles.meta}>
              {study.industry} · {study.city}
            </span>
            <Heading className={styles.name}>{study.name}</Heading>
            <p className={styles.summary}>{study.card.summary}</p>
            <p className={styles.stat}>
              <span className={styles.value}>{study.card.stat.value}</span>{" "}
              <span className={styles.label}>{study.card.stat.label}</span>
            </p>
            <span className={styles.more}>
              Read the case study <span className={styles.arr}>&rarr;</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
