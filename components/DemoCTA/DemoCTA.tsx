"use client";

import { useModal } from "@/context/ModalContext";

import styles from "./DemoCTA.module.css";

export default function DemoCTA() {
  const { openBookDemo } = useModal();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div>
          <span className={styles.eyebrow}>Let's talk</span>

          <h2>
            Have an IT challenge
            <br />
            <span>you want to solve?</span>
          </h2>

          <p>
            Tell us what you are looking to improve. We will help you identify
            the right approach for your environment.
          </p>
        </div>

        <button
          type="button"
          className={styles.button}
          onClick={openBookDemo}
        >
          Talk to us
          <span>→</span>
        </button>
      </div>
    </section>
  );
}