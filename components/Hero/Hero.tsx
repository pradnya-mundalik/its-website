"use client";

import Image from "next/image";

import Button from "../ui/Button/Button";
import styles from "./Hero.module.css";
import DashboardPreview from "../DashboardPreview/DashboardPreview";

type HeroProps = {
  onBookDemo: () => void;
  onQuote: () => void;
};

export default function Hero({
  onBookDemo,
  onQuote,
}: HeroProps) {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>

        {/* Left Side */}
        <div className={styles.content}>

          <span className={styles.partner}>
            Authorized ManageEngine Partner
          </span>

          <h1>
            Enterprise IT
            <br />
            Management
            <br />
            Made Simple
          </h1>

          <p>
            Helping organizations automate, secure,
            monitor and optimize their IT infrastructure
            using ManageEngine solutions.
          </p>

          <div className={styles.buttons}>
            <Button
              text="Book Demo"
              onClick={onBookDemo}
            />

            <Button
              text="Request Quote"
              onClick={onQuote}
            />
          </div>

        </div>

        {/* Right Side */}
        <div className={styles.imageBox}>
  <Image
  src="/images/hero/hero-dashboard-v1.png"
  alt="Enterprise IT Dashboard"
  width={900}
  height={600}
  priority
  className={styles.heroImage}
/>
        </div>

      </div>
    </section>
  );
}