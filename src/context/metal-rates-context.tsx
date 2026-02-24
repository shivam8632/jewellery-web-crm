"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { MetalRates } from "@/types";
import { getAdminSettings } from "@/lib/storage";

interface MetalRatesContextType {
  rates: MetalRates | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  lastUpdated: string | null;
}

const MetalRatesContext = createContext<MetalRatesContextType | null>(null);

export function MetalRatesProvider({ children }: { children: ReactNode }) {
  const [rates, setRates] = useState<MetalRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = useCallback(async () => {
    const settings = getAdminSettings();
    if (settings?.metalRateMode === "manual" && settings.manualRates) {
      setRates({
        ...settings.manualRates,
        lastUpdated: new Date().toISOString(),
        source: "manual",
      } as MetalRates);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/metal-rates?location=IN");
      const data = await res.json();
      setRates(data);
    } catch (e) {
      setError("Failed to fetch metal rates");
      setRates({
        gold24K: 16178,
        gold22K: 14830,
        silver: 285,
        platinum: 2850,
        diamond: 150000,
        lastUpdated: new Date().toISOString(),
        source: "api",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  return (
    <MetalRatesContext.Provider
      value={{
        rates,
        loading,
        error,
        refresh: fetchRates,
        lastUpdated: rates?.lastUpdated || null,
      }}
    >
      {children}
    </MetalRatesContext.Provider>
  );
}

export function useMetalRates() {
  const ctx = useContext(MetalRatesContext);
  if (!ctx) throw new Error("useMetalRates must be used within MetalRatesProvider");
  return ctx;
}
