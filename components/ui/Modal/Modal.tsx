"use client";

import { ReactNode, useEffect } from "react";
import styles from "./Modal.module.css";

type ModalProps = {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({
  isOpen,
  title,
  onClose,
  children,
}: ModalProps) {
 
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.removeProperty("overflow");
  }

  return () => {
    document.body.style.removeProperty("overflow");
  };
}, [isOpen]);
 if (!isOpen) return null;



  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2>{title}</h2>

          <button
  className={styles.close}
  onClick={onClose}
>
  ×
</button>
        </div>

        <div className={styles.body}>
          {children}
        </div>
      </div>
    </div>
  );
}