"use client";

import Button from "../ui/Button/Button";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          ITS
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          <a href="#solutions">Solutions</a>
          <a href="#services">Services</a>
          <a href="#ai">AI Assistant</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* CTA */}
        <Button text="Book Demo" />
      </div>
    </header>
  );
}