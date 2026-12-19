import Link from "next/link";
import styles from "./ContactCTA.module.css";

export default function ContactCTA() {
  return (
    <section className={styles.contactCTA}>
      <div className={styles.backgroundElement}>
        01
      </div>

      <div className={styles.container}>
        <p className={styles.label}>
          START THE CONVERSATION
        </p>

        <h2>
          Let's build your
          <br />
          next <span>advantage.</span>
        </h2>

        <p className={styles.description}>
          Navigate complexity with greater clarity,
          intelligence and strategic confidence.
          Let&apos;s explore how Law Bridge Capital
          can support your next move.
        </p>

        <Link
          href="/request-evaluation"
          className={styles.button}
        >
          START A CONVERSATION
          <span>↗</span>
        </Link>
      </div>
    </section>
  );
}