"use client";

import styles from "./Navbar.module.css";
import Button from "../ui/Button/Button";
import { scrollToSection } from "@/utils/scrollToSection";


type NavbarProps = {
  onBookDemo: () => void;
};

export default function Navbar({ onBookDemo }: NavbarProps) {
  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <button
          type="button"
          className={styles.logo}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          ITS
        </button>
        

        {/* Navigation */}
        <nav className={styles.navlinks}>
          <button
            type="button"
            onClick={() => scrollToSection("solutions")}
          >
            Solutions
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("services")}
          >
            Services
          </button>

          {/* <button
            type="button"
            onClick={() => scrollToSection("assistant")}
          >
            AI Assistant
          </button> */}

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
        </nav>

        {/* CTA */}
    <Button
  text="Book Demo"
  onClick={onBookDemo}
/>
      </div>
    </header>
  );
}