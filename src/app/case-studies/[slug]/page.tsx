import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { QuoteCta } from "@/components/quote-cta";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import {
  CASE_STUDIES,
  getCaseStudy,
  type CaseStudyItem,
} from "@/lib/case-studies-data";
import { pageMetadata } from "@/lib/page-metadata";
import shared from "@/styles/section.module.css";
import styles from "../case-studies.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  return pageMetadata({
    title: study.seoTitle,
    description: study.seoDescription,
    path: `/case-studies/${study.slug}`,
  });
}

function Item({ lead, text }: CaseStudyItem) {
  return (
    <>
      {lead && <strong>{lead}</strong>} {text}
    </>
  );
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <article>
          <header className={styles.header}>
            <div className="wrap">
              <p className={shared.kicker}>
                Case study · {study.industry} · {study.city}
              </p>
              <p className={styles.client}>{study.name}</p>
              <h1 className={styles.h1}>{study.headline}</h1>
              <p className={styles.lede}>{study.intro}</p>
            </div>
          </header>

          <dl className={styles.stats}>
            {study.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.body}>
            <div className="wrap">
              {study.sections.map((section, i) => (
                <Reveal key={section.title} className={styles.row}>
                  <div className={styles.rowHead}>
                    <span className={styles.num}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2>{section.title}</h2>
                  </div>
                  <div className={styles.copy}>
                    {section.statement && (
                      <p className={styles.statement}>{section.statement}</p>
                    )}
                    {section.blocks.map((block, j) =>
                      block.type === "list" ? (
                        <ul key={j}>
                          {block.items.map((item) => (
                            <li key={item.text}>
                              <Item {...item} />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p key={j}>
                          <Item lead={block.lead} text={block.text} />
                        </p>
                      ),
                    )}
                  </div>
                </Reveal>
              ))}
              <Link href="/case-studies" className={styles.back}>
                &larr; Case studies
              </Link>
            </div>
          </div>
        </article>
        <QuoteCta lead={study.ctaLead} />
      </main>
      <Footer />
    </>
  );
}
