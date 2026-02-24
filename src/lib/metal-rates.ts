"use client";

import type { MetalRates } from "@/types";

const TROY_OZ_TO_GRAM = 31.1035;

// MetalpriceAPI returns rates in USD per troy oz
// We need: price per gram in INR
// Formula: (USD per oz / 31.1035) * USD to INR rate = INR per gram

export interface MetalPriceApiResponse {
  success: boolean;
  base: string;
  timestamp: number;
  rates?: {
    USDXAU?: number; // 1 oz gold in USD
    USDXAG?: number; // 1 oz silver in USD
    USDXPT?: number; // 1 oz platinum in USD
    USDINR?: number; // 1 USD in INR
  };
  error?: { code: number; info: string };
}

export async function fetchMetalRatesFromApi(): Promise<MetalRates | null> {
  const apiKey = process.env.NEXT_PUBLIC_METAL_PRICE_API_KEY;

  if (!apiKey) {
    return getFallbackRates();
  }

  try {
    const res = await fetch(
      `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=USD&currencies=XAU,XAG,XPT,INR`,
      { next: { revalidate: 3600 } },
    );
    const data: MetalPriceApiResponse = await res.json();

    if (!data.success || !data.rates) {
      return getFallbackRates();
    }

    const {
      USDXAU = 2650,
      USDXAG = 32,
      USDXPT = 950,
      USDINR = 83,
    } = data.rates;

    // Convert from USD per troy oz to INR per gram
    const gold24KPerGram = (USDXAU / TROY_OZ_TO_GRAM) * USDINR;
    const gold22KPerGram = gold24KPerGram * (22 / 24);
    const silverPerGram = (USDXAG / TROY_OZ_TO_GRAM) * USDINR;
    const platinumPerGram = (USDXPT / TROY_OZ_TO_GRAM) * USDINR;

    return {
      gold24K: Math.round(gold24KPerGram * 100) / 100,
      gold22K: Math.round(gold22KPerGram * 100) / 100,
      silver: Math.round(silverPerGram * 100) / 100,
      platinum: Math.round(platinumPerGram * 100) / 100,
      diamond: 150000, // No free diamond API - use admin override
      lastUpdated: new Date(data.timestamp * 1000).toISOString(),
      source: "api",
    };
  } catch {
    return getFallbackRates();
  }
}

export function getFallbackRates(): MetalRates {
  // India fallback rates (INR per gram) - approximate market rates
  return {
    gold24K: 16178,
    gold22K: 14830,
    silver: 285,
    platinum: 2850,
    diamond: 150000,
    lastUpdated: new Date().toISOString(),
    source: "api",
  };
}

export function getMetalRateForProduct(
  rates: MetalRates,
  purity: string,
  category: string,
): number {
  const p = purity.toUpperCase();
  if (p.includes("24") || p === "24K") return rates.gold24K;
  if (p.includes("22") || p === "22K") return rates.gold22K;
  if (category === "silver") return rates.silver;
  if (category === "platinum") return rates.platinum;
  // Diamond/gemstone jewellery metal setting is typically gold
  if (category === "diamond" || category === "gemstone") return rates.gold22K;
  return rates.gold22K; // default
}
