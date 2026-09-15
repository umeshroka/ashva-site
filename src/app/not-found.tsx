import Link from "next/link";
import buttons from "@/styles/buttons.module.css";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <p className={styles.kicker}>404</p>
      <h1 className={styles.h1}>
        Not built <em>right</em> here.
      </h1>
      <p className={styles.body}>
        That page doesn&rsquo;t exist. Head back and we&rsquo;ll get you
        where you&rsquo;re going.
      </p>
      <Link href="/" className={buttons.btnPrimary}>
        Back to home <span className={buttons.arr}>&rarr;</span>
      </Link>
    </main>
  );
}
