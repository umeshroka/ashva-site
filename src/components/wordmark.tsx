import Link from "next/link";
import styles from "./wordmark.module.css";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={className ? `${styles.logo} ${className}` : styles.logo}
    >
      Ashva<em>.</em>
    </Link>
  );
}
