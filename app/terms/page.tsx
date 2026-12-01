import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";
import styles from "./Terms.module.css";

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.container}>
        
          <div className={styles.header}>
            <span className={styles.eyebrow}>LEGAL</span>

            <h1>Terms of Use</h1>

            <p className={styles.updated}>
              Last updated: October 2026
            </p>
          </div>

          <div className={styles.content}>
            <p>
              These Terms of Use describe the general terms and conditions
              governing access to and use of the IT Anomalies website. This page
              currently contains placeholder content and will be replaced
              with the organization&apos;s finalized legal terms.
            </p>

            <section>
              <h2>1. Acceptance of Terms</h2>

              <p>
                By accessing or using this website, you acknowledge that you
                have read, understood, and agree to be bound by these Terms
                of Use and any applicable laws and regulations.
              </p>
            </section>

            <section>
              <h2>2. Website Use</h2>

              <p>
                You may use this website for lawful business and informational
                purposes. You agree not to use the website in a manner that
                could damage, disable, overburden, or interfere with the
                operation of the website.
              </p>
            </section>

            <section>
              <h2>3. Intellectual Property</h2>

              <p>
                Unless otherwise stated, the content, branding, graphics,
                designs, text, logos, and other materials displayed on this
                website are owned by or licensed to IT Anomalies.
              </p>

              <p>
                You may not reproduce, modify, distribute, publish, or use
                website materials for commercial purposes without prior
                written permission.
              </p>
            </section>

            <section>
              <h2>4. Information Submitted by Users</h2>

              <p>
                When submitting information through our website, you agree
                that the information provided is accurate and that you have
                the right to provide such information.
              </p>
            </section>

            <section>
              <h2>5. Third-Party Links</h2>

              <p>
                Our website may contain links to third-party websites or
                services. These links are provided for convenience, and IT Anomalies
                is not responsible for the content, availability, or practices
                of third-party websites.
              </p>
            </section>

            <section>
              <h2>6. Disclaimer</h2>

              <p>
                The information provided on this website is intended for
                general informational purposes. While we aim to keep the
                information accurate and current, we do not guarantee that
                all information is complete, accurate, or error-free.
              </p>
            </section>

            <section>
              <h2>7. Limitation of Liability</h2>

              <p>
                To the extent permitted by applicable law, IT Anomalies will not be
                responsible for indirect, incidental, consequential, or other
                damages arising from the use of or inability to use this
                website.
              </p>
            </section>

            <section>
              <h2>8. Changes to These Terms</h2>

              <p>
                We may update these Terms of Use from time to time. Any
                updated version will be published on this page and will
                include a revised effective or update date.
              </p>
            </section>

            <section>
              <h2>9. Governing Law</h2>

              <p>
                These terms will be subject to the applicable laws and
                regulations governing the organization and its operations.
                Specific jurisdictional provisions will be added to the final
                version of these terms.
              </p>
            </section>

            <section>
              <h2>10. Contact</h2>

              <p>
                If you have questions regarding these Terms of Use, please
                contact us through our{" "}
                <Link href="/contact-us">Contact Us</Link> page.
              </p>
            </section>

            <div className={styles.notice}>
              <strong>Placeholder content</strong>
              <p>
                These Terms of Use contain sample content for development
                purposes. Please replace them with your organization&apos;s
                finalized terms before launch.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}