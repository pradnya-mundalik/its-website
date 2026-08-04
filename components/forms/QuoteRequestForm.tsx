"use client";

import { useRef } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Form.module.css";

export default function QuoteRequestForm() {

  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {

    e.preventDefault();

    if (!form.current) return;

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(() => {
        alert("Quote request submitted!");
        form.current?.reset();
      });

  };

  return (

    <form
      ref={form}
      onSubmit={sendEmail}
      className={styles.form}
    >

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
      />

      <select name="product">
        <option>Endpoint Central</option>
        <option>ServiceDesk Plus</option>
        <option>ADManager Plus</option>
        <option>OpManager</option>
      </select>

      <textarea
        name="requirement"
        rows={4}
        placeholder="Tell us about your requirement..."
      />

      <button type="submit">
        Request Quote
      </button>

    </form>

  );
}