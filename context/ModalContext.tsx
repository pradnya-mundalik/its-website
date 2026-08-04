"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import Modal from "@/components/ui/Modal/Modal";
import BookDemoForm from "@/components/forms/BookDemoForm";
import QuoteForm from "@/components/QuoteForm/QuoteForm";

type ModalContextType = {
  openBookDemo: () => void;
  openQuote: () => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function ModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [demoOpen, setDemoOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        openBookDemo: () => setDemoOpen(true),
        openQuote: () => setQuoteOpen(true),
      }}
    >
      {children}

      {/* Book Demo Modal */}
      <Modal
        isOpen={demoOpen}
        title="Book Demo"
        onClose={() => setDemoOpen(false)}
      >
        <BookDemoForm />
      </Modal>

      {/* Quote Modal */}
      <Modal
        isOpen={quoteOpen}
        title="Request Quote"
        onClose={() => setQuoteOpen(false)}
      >
        <QuoteForm />
      </Modal>
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModal must be used inside ModalProvider");
  }

  return context;
}