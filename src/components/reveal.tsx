"use client";

import type { ElementType, ReactNode } from "react";
import { useReveal } from "@/lib/use-reveal";
import styles from "./reveal.module.css";

const DELAY_CLASS = ["", styles.delay1, styles.delay2, styles.delay3] as const;

// A drop-in replacement for a plain wrapping element (usually a div that
// already exists at that spot) that fades up into view once scrolled to.
// Not used on the Hero: that content must stay immediately, unconditionally
// visible so the H1 — the page's LCP element — is never gated behind
// client-side JS (see the Performance notes in the SEO section).
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  id,
  children,
}: {
  as?: ElementType;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const { ref, state } = useReveal<HTMLElement>();
  const classes = [
    className,
    styles.reveal,
    state === "hidden" ? styles.hidden : "",
    DELAY_CLASS[delay],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} id={id} className={classes}>
      {children}
    </Tag>
  );
}
