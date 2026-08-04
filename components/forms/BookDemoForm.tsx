"use client";

import { useRef } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Form.module.css";

export default function BookDemoForm() {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_DEMO_TEMPLATE_ID!,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(() => {
        alert("Demo request sent successfully!");
        form.current?.reset();
      })
      .catch(() => {
        alert("Something went wrong.");
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} className={styles.form}>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Business Email"
        required
      />

      <input
        type="text"
        name="company"
        placeholder="Company Name"
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
      />

      <select name="product">
        <option>Endpoint Central</option>
        <option>ServiceDesk Plus</option>
        <option>ADManager Plus</option>
        <option>OpManager</option>
      </select>

      <input
        type="date"
        name="date"
      />

      <input
        type="time"
        name="time"
      />

      <button type="submit">
        Schedule Demo
      </button>

    </form>
  );
}