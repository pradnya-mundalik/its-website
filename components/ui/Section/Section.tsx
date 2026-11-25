"use client";

import type { ReactNode } from "react";

import { motion } from "framer-motion";
import styles from "./Section.module.css";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export default function Section({
  children,
  className,
  id,
}: Props) {
  return (
    <motion.section
      id={id}
      className={`${styles.section} ${className || ""}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.section>
  );
}