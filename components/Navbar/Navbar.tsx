"use client";

import { usePathname, useRouter } from "next/navigation";

import styles from "./Navbar.module.css";
import Button from "../ui/Button/Button";
import { scrollToSection } from "@/utils/scrollToSection";
import { useModal } from "@/context/ModalContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBookDemo } = useModal();

  const navigateOrScroll = (section: string) => {
    if (pathname === "/") {
      scrollToSection(section);
    } else {
      sessionStorage.setItem("scrollTo", section);
      router.push("/");
    }
  };

  const handleLogoClick = () => {
    if (pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      sessionStorage.removeItem("scrollTo");
      router.push("/");
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <button
          type="button"
          className={styles.logo}
          onClick={handleLogoClick}
        >
          ITS
        </button>

        {/* Navigation */}
        <nav className={styles.navlinks}>
          <button
            type="button"
            onClick={() => navigateOrScroll("solutions")}
          >
            Solutions
          </button>

          <button
            type="button"
            onClick={() => navigateOrScroll("services")}
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => navigateOrScroll("quote")}
          >
            Request Quote
          </button>
        </nav>

        {/* CTA */}
        <Button
          text="Book Demo"
          onClick={openBookDemo}
        />
      </div>
    </header>
  );
}