
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import styles from "./Navbar.module.css";
import Button from "../ui/Button/Button";
import { useNavigation } from "@/context/NavigationContext";

const eventsUrl = "https://www.manageengine.com/events.html";

const navigation = [
  {
    label: "Solutions",
    href: "/solutions",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "About Us",
    href: "/about-us",
  },
  {
    label: "Contact Us",
    href: "/contact-us",
  },
];

function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setScrollToConversation } = useNavigation();

  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const handleTalkToUs = () => {
    closeMobileMenu();
    setScrollToConversation(true);
    router.push("/contact-us");
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          onClick={closeMobileMenu}
          aria-label="IT Anomalies Home"
        >
          <Image
            src="/images/logo.png"
            alt="IT Anomalies"
            width={180}
            height={65}
            priority
            className={styles.logoImage}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.navlinks} aria-label="Main navigation">
          {navigation.map((item) => {
            const active = isActiveRoute(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? styles.active : ""}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}

          <a
            href={eventsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
          >
            Upcoming Events
            <span>↗</span>
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className={styles.desktopCta}>
          <Button
            text="Talk to us"
            className={styles.navbarCta}
            onClick={handleTalkToUs}
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${
          mobileOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => {
            const active = isActiveRoute(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? styles.mobileActive : ""}
                aria-current={active ? "page" : undefined}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            );
          })}

          <a
            href={eventsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Upcoming Events <span>↗</span>
          </a>

          <div className={styles.mobileCta}>
            <Button
              text="Talk to us"
              className={styles.navbarCta}
              onClick={handleTalkToUs}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
