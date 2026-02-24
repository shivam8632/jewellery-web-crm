"use client";

import { MetalRatesProvider, useMetalRates } from "@/context/metal-rates-context";
import { CartProvider } from "@/context/cart-context";

const fallbackRates = {
  gold24K: 6250,
  gold22K: 5729,
  silver: 82,
  platinum: 2850,
  diamond: 150000,
  lastUpdated: new Date().toISOString(),
  source: "api" as const,
};

function CartProviderWithRates({ children }: { children: React.ReactNode }) {
  const { rates } = useMetalRates();
  return (
    <CartProvider rates={rates || fallbackRates}>{children}</CartProvider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MetalRatesProvider>
      <CartProviderWithRates>{children}</CartProviderWithRates>
    </MetalRatesProvider>
  );
}
