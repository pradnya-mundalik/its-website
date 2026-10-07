"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

type NavigationContextType = {
  scrollToConversation: boolean;
  setScrollToConversation: (value: boolean) => void;
};

const NavigationContext =
  createContext<NavigationContextType>({
    scrollToConversation: false,
    setScrollToConversation: () => {},
  });

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrollToConversation, setScrollToConversation] =
    useState(false);

  return (
    <NavigationContext.Provider
      value={{
        scrollToConversation,
        setScrollToConversation,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}