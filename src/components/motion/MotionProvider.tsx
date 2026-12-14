"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { MotionIntensity } from "@/lib/types";

const STORAGE_KEY = "motion-intensity";

interface MotionContextValue {
  intensity: MotionIntensity;
  reduced: boolean;
}

const MotionContext = createContext<MotionContextValue>({
  intensity: "moderate",
  reduced: false,
});

export function MotionProvider({
  defaultIntensity,
  children,
}: {
  defaultIntensity: MotionIntensity;
  children: ReactNode;
}) {
  const [value, setValue] = useState<MotionContextValue>({
    intensity: defaultIntensity,
    reduced: false,
  });

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as MotionIntensity | null;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setValue({
        intensity: stored && ["subtle", "moderate", "expressive"].includes(stored)
          ? stored
          : defaultIntensity,
        reduced: mq.matches,
      });
    };
    apply();
    mq.addEventListener("change", apply);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) apply();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", apply);
      window.removeEventListener("storage", onStorage);
    };
  }, [defaultIntensity]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion(): MotionContextValue {
  return useContext(MotionContext);
}
