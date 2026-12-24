"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/nav-links";
import { Wordmark } from "@/components/wordmark";
import { ThemeToggleButton } from "@/components/theme-toggle-button";
import { QuoteTrigger } from "@/components/quote-trigger";
import { useFocusTrap } from "@/lib/use-focus-trap";
import buttons from "@/styles/buttons.module.css";
import styles from "./site-header.module.css";

export function SiteHeader() {
  // Always starts false, matching the server-rendered default — window.scrollY
  // isn't knowable during SSR, and a lazy read here would mismatch the client
  // hydration pass on pages that load already scrolled (e.g. browser scroll
  // restoration). Corrected in useLayoutEffect below, before paint.
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useLayoutEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);
  const drawerTrapRef = useFocusTrap<HTMLDivElement>(drawerOpen);

  return (
    <>
      <nav
        id="nav"
        className={scrolled ? `${styles.nav} ${styles.scrolled}` : styles.nav}
      >
        <Wordmark />
        <div className={styles.navRight}>
          <div className={styles.navLinks}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.navLink}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <ThemeToggleButton />
          <QuoteTrigger className={styles.navCta}>Get a Quote</QuoteTrigger>
          <button
            type="button"
            className={
              drawerOpen ? `${styles.burger} ${styles.on}` : styles.burger
            }
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            aria-controls="drawer"
            onClick={() => setDrawerOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        id="drawer"
        ref={drawerTrapRef}
        className={drawerOpen ? `${styles.drawer} ${styles.open}` : styles.drawer}
      >
        <nav className={styles.drawerLinks} aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <Link key={link.href} href={link.href} onClick={closeDrawer}>
              <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.drawerFoot}>
          <QuoteTrigger
            className={`${buttons.btnPrimary} ${styles.drawerQuote}`}
            onClick={closeDrawer}
          >
            Get a quote <span className={buttons.arr}>&rarr;</span>
          </QuoteTrigger>
        </div>
      </div>
    </>
  );
}
