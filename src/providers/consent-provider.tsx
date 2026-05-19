"use client";

import { createContext, useContext, useState } from "react";

type ConsentStatus = "unknown" | "all" | "essential";

interface ConsentContextValue {
  status: ConsentStatus;
  acceptAll: () => void;
  acceptEssential: () => void;
}

const ConsentContext = createContext<ConsentContextValue>({
  status: "unknown",
  acceptAll: () => undefined,
  acceptEssential: () => undefined,
});

const COOKIE_KEY = "ln_consent";

function getInitialConsent(): ConsentStatus {
  if (typeof window === "undefined") return "unknown";
  try {
    const stored = localStorage.getItem(COOKIE_KEY) as ConsentStatus | null;
    return stored === "all" || stored === "essential" ? stored : "unknown";
  } catch {
    return "unknown";
  }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>(getInitialConsent);

  function persist(value: ConsentStatus) {
    setStatus(value);
    try {
      localStorage.setItem(COOKIE_KEY, value);
    } catch {
      // ignore
    }
  }

  return (
    <ConsentContext.Provider
      value={{
        status,
        acceptAll: () => persist("all"),
        acceptEssential: () => persist("essential"),
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  return useContext(ConsentContext);
}
