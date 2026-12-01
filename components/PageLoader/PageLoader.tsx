
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./PageLoader.module.css";

export default function PageLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleLinkClick = (event: MouseEvent) => {
      // Only handle normal left-click navigation
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement;
      const link = target.closest("a");

      if (!link) return;

      // Ignore external links, new tabs, downloads and disabled links
      if (
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        link.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }

      const href = link.getAttribute("href");

      if (!href || href.startsWith("#")) return;

      const destination = new URL(href, window.location.href);

      if (destination.origin !== window.location.origin) return;

      // Don't show loader for the current page
      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      ) {
        return;
      }

      setIsLoading(true);
    };

    document.addEventListener("click", handleLinkClick);

    return () => {
      document.removeEventListener("click", handleLinkClick);
    };
  }, []);

  // Hide loader after the new route has loaded
  useEffect(() => {
    setIsLoading(false);
  }, [pathname]);

  // Safety fallback if navigation does not complete
  useEffect(() => {
    if (!isLoading) return;

    const timeout = window.setTimeout(() => {
      setIsLoading(false);
    }, 15000);

    return () => window.clearTimeout(timeout);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div
      className={styles.overlay}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className={styles.loaderContent}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>I</span>
          <span>TS</span>
        </div>

        <div className={styles.spinner} />

        <p className={styles.loadingText}>Preparing your experience</p>
      </div>
    </div>
  );
}
