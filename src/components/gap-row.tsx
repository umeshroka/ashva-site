"use client";

import { useReveal } from "@/lib/use-reveal";
import styles from "./gap-section.module.css";
import revealStyles from "./reveal.module.css";

export function GapRow({
  index,
  heading,
  body,
}: {
  index: string;
  heading: string;
  body: string;
}) {
  const { ref, state } = useReveal<HTMLDivElement>();
  const visible = state === "visible";

  return (
    <div
      ref={ref}
      className={
        state === "hidden"
          ? `${styles.row} ${revealStyles.reveal} ${revealStyles.hidden}`
          : `${styles.row} ${revealStyles.reveal}`
      }
    >
      <div className={styles.idx}>{index}</div>
      <h3>
        <span
          className={visible ? `${styles.strike} ${styles.in}` : styles.strike}
        >
          {heading}
        </span>
      </h3>
      <p>{body}</p>
    </div>
  );
}
