
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useNavigation } from "@/context/NavigationContext";
import Button from "../ui/Button/Button";
import styles from "./Hero.module.css";

export default function Hero() {
  const { setScrollToConversation } = useNavigation();
  const router = useRouter();

  const handleTalkToUs = () => {
    setScrollToConversation(true);
    router.push("/contact-us");
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        {/* LEFT CONTENT */}
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Enterprise IT Solutions
          </div>

          <h1 className={styles.title}>
            IT that moves
            <br />
            <span>business forward.</span>
          </h1>

          <p className={styles.description}>
            We design, implement, and support smarter IT environments that
            keep your organization secure, connected, and ready for what&apos;s
            next.
          </p>

          <div className={styles.actions}>
            <Button text="Talk to us" onClick={handleTalkToUs} />

            <Link href="/solutions" className={styles.secondaryButton}>
              Explore solutions
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={styles.heroNote}>
            <span className={styles.noteLine} />
            <p>Technology built around the way your business works.</p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className={styles.visual}>
          <div className={styles.visualGlow} />

          <div className={styles.imageWrap}>
            <Image
              src="/images/homepage.png"
              alt="Modern enterprise IT infrastructure and connected technology"
              width={1200}
              height={1000}
              priority
              className={styles.heroImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
