"use client";

import Image from "next/image";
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
          <Image
            src="/logo/LogoPlaceholder.jpg"
            alt="ITS Logo"
            width={46}
            height={46}
            priority
          />

          <span>ITS</span>
        </button>

        {/* Navigation */}
        <nav className={styles.navlinks}>
          <button onClick={() => scrollToSection("solutions")}>
            Solutions
          </button>

          <button onClick={() => scrollToSection("services")}>
            Services
          </button>

          <button onClick={() => scrollToSection("quote")}>
            Request Quote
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