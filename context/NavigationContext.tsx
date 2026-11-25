
"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

type NavigationContextType = {
  scrollToConversation: boolean;
  setScrollToConversation: (value: boolean) => void;
};

const NavigationContext = createContext<NavigationContextType>({
  scrollToConversation: false,
  setScrollToConversation: () => {},
});

export function NavigationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [scrollToConversation, setScrollToConversation] =
    useState(false);

  const value = useMemo(
    () => ({
      scrollToConversation,
      setScrollToConversation,
    }),
    [scrollToConversation]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
