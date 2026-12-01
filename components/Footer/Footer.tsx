
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.accentLine} />

      <div className={styles.container}>
        {/* Main Footer Row */}
        <div className={styles.mainRow}>
          <Link href="/" className={styles.brand} aria-label="IT Anomalies home">
            <Image
              src="/images/logo.png"
              alt="IT Anomalies"
              width={190}
              height={65}
              className={styles.logoImage}
            />

            <span className={styles.tagline}>
              Enterprise IT Solutions
            </span>
          </Link>

          <div className={styles.statement}>
            <span className={styles.statementTitle}>
              CONNECTED. SECURE. SCALABLE.
            </span>

            <span className={styles.statementText}>
              Enterprise technology built for what&apos;s next.
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom Footer Row */}
        <div className={styles.bottomRow}>
          <span className={styles.copyright}>
            © 2026 IT Anomalies. All Rights Reserved.
          </span>

          <nav className={styles.links} aria-label="Footer navigation">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact-us">Contact Us</Link>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IT Anomalies on LinkedIn"
              className={styles.linkedin}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={styles.linkedinIcon}
              >
                <path
                  d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.02 2.02 0 1 0 5.25 7.04 2.02 2.02 0 0 0 5.25 3ZM20.44 13.4c0-3.46-1.85-5.07-4.32-5.07-1.99 0-2.88 1.09-3.38 1.85V8.5H9.36V20h3.38v-6.39c0-1.68.32-3.3 2.4-3.3 2.05 0 2.08 1.91 2.08 3.41V20h3.38l-.16-6.6Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
