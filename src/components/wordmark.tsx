import styles from "./wordmark.module.css";

export function Wordmark({ className }: { className?: string }) {
  return (
    <a href="#" className={className ? `${styles.logo} ${className}` : styles.logo}>
      Ashva<em>.</em>
    </a>
  );
}
