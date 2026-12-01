
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";

import styles from "./AIAssistant.module.css";

type Message = {
  id: number;
  sender: "assistant" | "visitor";
  text: string;
};

const questions = [
  {
    question: "What does ITS do?",
    answer:
      "ITS helps organizations make better use of technology through IT advisory, solution delivery, implementation, team enablement, and ongoing technology services. Our focus is on practical solutions that support your business.",
  },
  {
    question: "What is ManageEngine?",
    answer:
      "ManageEngine offers a broad range of IT management software. Its solutions help organizations manage IT services, endpoints, networks, identities, security, and IT operations. ITS is an Official ManageEngine Partner and Authorized Reseller.",
  },
  {
    question: "Which products do you offer?",
    answer:
      "We work with ManageEngine solutions across several areas, including ServiceDesk Plus for IT service management, Endpoint Central for endpoint management, OpManager for network monitoring, ADManager Plus for identity administration, Log360 for security information and event management, and PAM360 for privileged access management.",
  },
  {
    question: "What services does ITS provide?",
    answer:
      "Our services include IT advisory, solution planning, implementation and delivery, team enablement, and ongoing technology care. We can discuss your requirements and help identify a suitable approach.",
  },
  {
    question: "Can I request a product demo?",
    answer:
      "Yes! You can contact our team to discuss the ManageEngine product you're interested in and request a product demonstration.",
  },
  {
    question: "How can I get a quotation?",
    answer:
      "Quotation requirements depend on the product, licensing, and your organization's needs. Contact our team with the products you're considering, and we'll help with the next steps.",
  },
  {
    question: "I need technical support",
    answer:
      "We can help you discuss your IT management or technology requirements. Share a short description of what you need help with, or contact our team through the Contact Us page.",
  },
];

export default function AIAssistant() {
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [visitorMessage, setVisitorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (activeQuestion) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [activeQuestion]);

  const handleQuestionClick = (question: string) => {
    setActiveQuestion((current) =>
      current === question ? null : question
    );
  };

  const handleContactUs = () => {
    setIsOpen(false);
    router.push("/contact-us");
  };

  const handleEmailSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFormError("");
    setSuccessMessage("");

    const trimmedEmail = email.trim();
    const trimmedMessage = visitorMessage.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_CONTACTUS_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormError(
        "The email service is temporarily unavailable. Please use our Contact Us page."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: "Website Assistant Visitor",
          email: trimmedEmail,
          company: "Not provided",
          phone: "Not provided",
          interest: "Website Assistant Enquiry",
          message: [
            "New enquiry submitted through the ITS website assistant.",
            "",
            "Visitor message:",
            trimmedMessage || "No additional message provided.",
            "",
            "Selected question:",
            activeQuestion || "No question selected.",
          ].join("\n"),
        },
        {
          publicKey,
        }
      );

      setSuccessMessage(
        "Thank you! Your details have been sent to our team. We'll get in touch."
      );

      setEmail("");
      setVisitorMessage("");
    } catch (error) {
      console.error("Assistant email submission failed:", error);

      setFormError(
        "We couldn't send your enquiry. Please try again or use the Contact Us page."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setActiveQuestion(null);
    setShowEmailForm(false);
    setEmail("");
    setVisitorMessage("");
    setFormError("");
    setSuccessMessage("");
  };

  return (
    <div className={styles.assistant}>
      {isOpen && (
        <section
          className={styles.chatWindow}
          aria-label="ITS website assistant"
        >
          {/* HEADER */}
          <header className={styles.chatHeader}>
            <div className={styles.headerIdentity}>
              <div className={styles.botAvatar} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3v2M5 9h14v9H5z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="9" cy="13" r="1" fill="currentColor" />
                  <circle cx="15" cy="13" r="1" fill="currentColor" />
                  <path
                    d="M9 16h6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div>
                <strong>ITS Assistant</strong>
                <span>Here to help</span>
              </div>
            </div>

            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart conversation"
                title="Restart conversation"
              >
                ↻
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                title="Close"
              >
                ×
              </button>
            </div>
          </header>

          {/* CHAT BODY */}
          <div className={styles.chatBody}>
            <div className={styles.messageList}>
              <div className={styles.assistantMessage}>
                Hi! Welcome to ITS. I'm here to help you learn about our
                services and ManageEngine solutions. Choose a question
                below to get started.
              </div>
            </div>

            {/* QUESTIONS WITH EXPANDABLE ANSWERS */}
            <div className={styles.questionSection}>
              <p className={styles.sectionLabel}>
                EXPLORE COMMON QUESTIONS
              </p>

              <div className={styles.questionList}>
                {questions.map((item) => {
                  const isActive = activeQuestion === item.question;

                  return (
                    <div
                      key={item.question}
                      className={`${styles.questionItem} ${
                        isActive ? styles.questionItemActive : ""
                      }`}
                    >
                      <button
                        type="button"
                        className={styles.questionButton}
                        onClick={() =>
                          handleQuestionClick(item.question)
                        }
                        aria-expanded={isActive}
                      >
                        <span>{item.question}</span>

                        <span className={styles.questionArrow}>
                          {isActive ? "−" : "+"}
                        </span>
                      </button>

                      <div
                        className={`${styles.answerDrawer} ${
                          isActive ? styles.answerDrawerOpen : ""
                        }`}
                      >
                        <div className={styles.answerContent}>
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* CONTACT OPTIONS */}
            <div className={styles.contactSection}>
              <p>Need help with something specific?</p>

              <button
                type="button"
                className={styles.contactButton}
                onClick={handleContactUs}
              >
                Go to Contact Us <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                className={styles.emailToggle}
                onClick={() => {
                  setShowEmailForm((current) => !current);
                  setFormError("");
                  setSuccessMessage("");
                }}
              >
                {showEmailForm
                  ? "Hide email form"
                  : "Leave your email instead"}
              </button>
            </div>

            {/* EMAIL FORM */}
            {showEmailForm && (
              <form
                className={styles.emailForm}
                onSubmit={handleEmailSubmit}
              >
                <label htmlFor="assistant-email">
                  Your email address
                </label>

                <input
                  id="assistant-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                />

                <label htmlFor="assistant-message">
                  How can we help? <span>(optional)</span>
                </label>

                <textarea
                  id="assistant-message"
                  value={visitorMessage}
                  onChange={(event) =>
                    setVisitorMessage(event.target.value)
                  }
                  placeholder="Tell us briefly what you need..."
                  rows={3}
                  maxLength={1000}
                />

                {formError && (
                  <p className={styles.errorMessage} role="alert">
                    {formError}
                  </p>
                )}

                {successMessage && (
                  <p className={styles.successMessage} role="status">
                    {successMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send enquiry"}
                </button>
              </form>
            )}
          </div>

          {/* FOOTER */}
          <footer className={styles.chatFooter}>
            <span>ITS · Enterprise IT Solutions</span>
          </footer>
        </section>
      )}

      {/* FLOATING LAUNCHER */}
      <button
        type="button"
        className={styles.launcher}
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close ITS Assistant" : "Open ITS Assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <span className={styles.closeIcon}>×</span>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.5a2.5 2.5 0 0 1-1-2V5.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M8 8h8M8 11.5h5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
