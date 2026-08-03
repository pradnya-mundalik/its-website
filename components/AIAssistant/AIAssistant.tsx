"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./AIAssistant.module.css";
import { knowledgeBase } from "@/data/knowledgeBase";

type Product = {
  title: string;
  description: string;
  features: string[];
};

type Message = {
  sender: "user" | "bot";
  text?: string;
  product?: Product;
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "👋 Welcome to ITS! I'm your AI Assistant. Ask me about ManageEngine products, pricing, demos or services.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typing]);

  const getReply = (question: string): Message => {
    const q = question.toLowerCase();

    // Greeting
    if (["hi", "hello", "hey"].some(word => q.includes(word))) {
      return {
        sender: "bot",
        text: "Hello! 👋 How can I help you today?",
      };
    }

    // Thanks
    if (q.includes("thanks") || q.includes("thank")) {
      return {
        sender: "bot",
        text: "You're welcome! Feel free to ask about any ManageEngine solution.",
      };
    }

    // Recommendation
    if (
      q.includes("recommend") ||
      q.includes("which product")
    ) {
      return {
        sender: "bot",
        text:
          "For ITSM → ServiceDesk Plus\nFor Endpoint Management → Endpoint Central\nFor Network Monitoring → OpManager\nFor SIEM → Log360",
      };
    }

    // Product Search
    for (const item of knowledgeBase) {
      if (
        item.keywords.some(keyword =>
          q.includes(keyword)
        )
      ) {
        return {
          sender: "bot",
          product: {
            title: item.title,
            description: item.description,
            features: item.features,
          },
        };
      }
    }

    // Pricing
    if (
      q.includes("price") ||
      q.includes("pricing") ||
      q.includes("quote")
    ) {
      return {
        sender: "bot",
        text:
          "Pricing depends on product edition and license count. Please request a quote and our team will contact you.",
      };
    }

    // Demo
    if (
      q.includes("demo")
    ) {
      return {
        sender: "bot",
        text:
          "We provide FREE live demonstrations for all ManageEngine products.",
      };
    }

    // Services
    if (
      q.includes("service") ||
      q.includes("implementation") ||
      q.includes("migration")
    ) {
      return {
        sender: "bot",
        text:
          "ITS provides Consultation, Licensing, Implementation, Migration, Training and Managed Support.",
      };
    }

    return {
      sender: "bot",
      text:
        "I couldn't identify your request.\n\nTry asking about:\n• Endpoint Central\n• ServiceDesk Plus\n• OpManager\n• Log360\n• Pricing\n• Demo\n• Implementation",
    };
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const question = input;

    setMessages(prev => [
      ...prev,
      {
        sender: "user",
        text: question,
      },
    ]);

    setInput("");

    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      const response = getReply(question);

      setMessages(prev => [
        ...prev,
        response,
      ]);
    }, 1000);
  };

  return (
    <>
      <button
        className={styles.floatingButton}
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {open && (
        <div className={styles.chatBox}>

          <div className={styles.header}>
            <div>🤖 ITS AI Assistant</div>

            <span className={styles.online}>
              ● Online
            </span>
          </div>

          <div className={styles.messages}>

            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? styles.user
                    : styles.bot
                }
              >

                {msg.text && (
                  <p style={{ whiteSpace: "pre-line" }}>
                    {msg.text}
                  </p>
                )}

                {msg.product && (

                  <div className={styles.productCard}>

                    <h3>{msg.product.title}</h3>

                    <p>{msg.product.description}</p>

                    <ul>

                      {msg.product.features.map(feature => (

                        <li key={feature}>
                          ✓ {feature}
                        </li>

                      ))}

                    </ul>

                    <div className={styles.cardButtons}>

                      <a href="#demo">
                        <button>
                          Request Demo
                        </button>
                      </a>

                      <a href="#quote">
                        <button>
                          Get Quote
                        </button>
                      </a>

                    </div>

                  </div>

                )}

              </div>
            ))}

            {typing && (
              <div className={styles.bot}>
                Typing...
              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

          <div className={styles.suggestions}>

            <button
              onClick={() =>
                setInput("Endpoint Central")
              }
            >
              Endpoint
            </button>

            <button
              onClick={() =>
                setInput("ServiceDesk Plus")
              }
            >
              ServiceDesk
            </button>

            <button
              onClick={() =>
                setInput("Pricing")
              }
            >
              Pricing
            </button>

            <button
              onClick={() =>
                setInput("Need Demo")
              }
            >
              Demo
            </button>

          </div>

          <div className={styles.inputArea}>

            <input
              value={input}
              placeholder="Ask about ManageEngine..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />

            <button onClick={sendMessage}>
              Send
            </button>

          </div>

        </div>
      )}
    </>
  );
}