import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";
import styles from "./PrivacyPolicy.module.css";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.container}>
         
          <div className={styles.header}>
            <span className={styles.eyebrow}>LEGAL</span>

            <h1>Privacy Policy</h1>

            <p className={styles.updated}>
              Last updated: October 2026
            </p>
          </div>

          <div className={styles.content}>
            <p>
              This Privacy Policy explains how IT Anomalies collects, uses, and
              protects information provided through our website and services.
              This page currently contains placeholder content and will be
              updated with our finalized privacy policy.
            </p>

            <section>
              <h2>1. Information We Collect</h2>

              <p>
                We may collect information that you voluntarily provide when
                you contact us, request information, submit a form, or
                otherwise interact with our website.
              </p>

              <p>Information may include:</p>

              <ul>
                <li>Your name</li>
                <li>Email address</li>
                <li>Company or organization name</li>
                <li>Phone number</li>
                <li>Information included in your message</li>
                <li>Other information you choose to provide</li>
              </ul>
            </section>

            <section>
              <h2>2. How We Use Information</h2>

              <p>
                Information collected through our website may be used to
                respond to inquiries, provide requested information, improve
                our services, and communicate with you regarding relevant
                business matters.
              </p>
            </section>

            <section>
              <h2>3. Website Usage Information</h2>

              <p>
                We may collect limited technical information about how
                visitors interact with our website. This may include browser
                type, device information, pages visited, and general usage
                information.
              </p>
            </section>

            <section>
              <h2>4. Cookies</h2>

              <p>
                Our website may use cookies or similar technologies to
                improve functionality, understand website usage, and provide
                a better user experience.
              </p>
            </section>

            <section>
              <h2>5. Information Sharing</h2>

              <p>
                We do not intend to sell personal information. Information
                may be shared with trusted service providers when reasonably
                necessary to operate our website, communicate with visitors,
                or provide requested services.
              </p>
            </section>

            <section>
              <h2>6. Data Security</h2>

              <p>
                We take reasonable measures to protect information submitted
                through our website. However, no internet transmission or
                electronic storage system can be guaranteed to be completely
                secure.
              </p>
            </section>

            <section>
              <h2>7. Third-Party Services</h2>

              <p>
                Our website may use third-party services for functionality
                such as communication, analytics, hosting, or other business
                operations. These services may process information according
                to their own privacy policies.
              </p>
            </section>

            <section>
              <h2>8. Your Choices</h2>

              <p>
                You may contact us regarding information you have submitted
                through our website or request clarification about how your
                information is being used.
              </p>
            </section>

            <section>
              <h2>9. Changes to This Policy</h2>

              <p>
                We may update this Privacy Policy from time to time. Changes
                will be reflected on this page along with an updated revision
                date.
              </p>
            </section>

            <section>
              <h2>10. Contact Us</h2>

              <p>
                If you have questions about this Privacy Policy, please
                contact us through our{" "}
                <Link href="/contact-us">Contact Us</Link> page.
              </p>
            </section>

            <div className={styles.notice}>
              <strong>Placeholder content</strong>
              <p>
                This page contains sample legal content for development
                purposes. Please replace it with your organization&apos;s
                finalized Privacy Policy before launch.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}