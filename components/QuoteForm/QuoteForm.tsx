"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./QuoteForm.module.css";

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.product ||
      !formData.message
    ) {
      setStatus("Please fill all required fields.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          company: formData.company,
          product: formData.product,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setStatus("✅ Thank you! Your request has been sent.");

      setFormData({
        name: "",
        email: "",
        company: "",
        product: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("❌ Failed to send request. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <h2>Request a Quote</h2>

        <p>
          Fill in the form below and our team will contact you shortly.
        </p>

        <form className={styles.form} onSubmit={sendEmail}>
          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Business Email *"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
          />

          <select
            name="product"
            value={formData.product}
            onChange={handleChange}
          >
            <option value="">Select Product *</option>
            <option>ServiceDesk Plus</option>
            <option>Endpoint Central</option>
            <option>OpManager</option>
            <option>ADManager Plus</option>
            <option>Log360</option>
            <option>PAM360</option>
          </select>

          <textarea
            rows={5}
            name="message"
            placeholder="Tell us about your requirement *"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Request Quote"}
          </button>

          {status && (
            <p className={styles.status}>
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}