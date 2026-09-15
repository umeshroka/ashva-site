import { NAV_LINKS } from "@/lib/nav-links";
import { SERVICES } from "@/lib/services-data";
import { Wordmark } from "@/components/wordmark";
import { QuoteTrigger } from "@/components/quote-trigger";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footGrid}>
        <div className={styles.footBrand}>
          <Wordmark />
          <p>
            Odoo ERP consulting for growing businesses. Enterprise-grade
            thinking, without the enterprise price tag.
          </p>
        </div>
        <div className={styles.footCol}>
          <p className={styles.footLabel}>Services</p>
          <div className={styles.footLinks}>
            {SERVICES.map((service) => (
              <a key={service.slug} href="#services">
                {service.name}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.footCol}>
          <p className={styles.footLabel}>Company</p>
          <div className={styles.footLinks}>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <QuoteTrigger>Get a Quote</QuoteTrigger>
            <a href="https://www.odoo.com" target="_blank" rel="noopener">
              About Odoo ↗
            </a>
          </div>
        </div>
      </div>
      <div className={styles.footBase}>
        <span>© 2026 Ashva. All rights reserved.</span>
      </div>
    </footer>
  );
}
