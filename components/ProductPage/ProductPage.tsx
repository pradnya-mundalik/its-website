"use client";

import Image from "next/image";
import {
  ShieldCheck,
  Package,
  Laptop,
  MonitorSmartphone,
  Usb,
  BarChart3,
} from "lucide-react";
import { useModal } from "@/context/ModalContext";

import styles from "./ProductPage.module.css";
import { Product } from "@/data/products";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  product: Product;
};

export default function ProductPage({ product }: Props) {
  const { openBookDemo, openQuote } = useModal();
  const featureIcons = [
  ShieldCheck,
  Package,
  Laptop,
  MonitorSmartphone,
  Usb,
  BarChart3,
];

  return (
    <>
      {/* Hero */}

      <section className={styles.hero}>
        <div className={styles.container}>
          
          <div className={styles.left}>
            <div className={styles.back}>
  <Link href="/">
    <ArrowLeft size={18} />
    Back to Home
  </Link>
</div>
            <span className={styles.badge}>
              {product.badge}
            </span>

            <h1>{product.title}</h1>

            <p>{product.description}</p>

            <div className={styles.buttons}>
              <button onClick={openBookDemo}>
                Book Demo
              </button>

              <button
                className={styles.secondary}
                onClick={openQuote}
              >
                Request Quote
              </button>
            </div>
          </div>

          <div className={styles.right}>
            <Image
              src={product.heroImage}
              alt={product.title}
              width={650}
              height={500}
              priority
            />
          </div>
        </div>
      </section>

      {/* Features */}

      <section className={styles.features}>
        <div className={styles.container}>
          <h2>Key Features</h2>

          <div className={styles.grid}>
           {product.features.map((feature, index) => {
  const Icon = featureIcons[index];

  return (
    <div key={feature.title} className={styles.card}>
      <Icon size={36} />

      <h3>{feature.title}</h3>

      <p>{feature.description}</p>
    </div>
  );
})}
          </div>
        </div>
      </section>

      {/* Benefits */}

      <section className={styles.benefits}>
        <div className={styles.benefitsWrapper}>
          <h2>Benefits</h2>

          <div className={styles.benefitGrid}>
            {product.benefits.map((benefit) => (
              <div
                key={benefit}
                className={styles.benefit}
              >
                ✓ {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}

      <section className={styles.platforms}>
        <div className={styles.container}>
          <h2>Supported Platforms</h2>

          <div className={styles.platformGrid}>
            {product.platforms.map((platform) => (
              <div
                key={platform}
                className={styles.platform}
              >
                {platform}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className={styles.faq}>
        <div className={styles.container}>
          <h2>Frequently Asked Questions</h2>

          {product.faqs.map((faq) => (
            <div
              key={faq.question}
              className={styles.faqItem}
            >
              <h3>{faq.question}</h3>

              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}