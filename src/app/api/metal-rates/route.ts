import { NextResponse } from "next/server";
import type { MetalRates } from "@/types";

const TROY_OZ_TO_GRAM = 31.1035;

// India-specific fallback rates (INR per gram) - approximate market rates
function getFallbackRates(): MetalRates {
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

// GoldPricez API - Returns India gold/silver rates in INR per gram
interface GoldPricezResponse {
  gram_in_inr?: number;
  gram_in_usd?: number;
  silver_gram_in_inr?: number;
  silver_gram_in_usd?: number;
  ounce_price_usd?: string;
  error?: boolean;
}

async function fetchGoldPricezRates(): Promise<MetalRates | null> {
  const apiKey = process.env.GOLDPRICEZ_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      "https://goldpricez.com/api/rates/currency/inr/measure/gram/metal/all",
      {
        cache: "no-store",
        headers: { "X-API-KEY": apiKey },
      },
    );
    const data: GoldPricezResponse = await res.json();

    if (data.error || (!data.gram_in_inr && !data.gram_in_usd)) {
      return null;
    }

    // GoldPricez returns 24K gold; 22K = 24K * (22/24)
    const gold24K = data.gram_in_inr ?? 0;
    if (gold24K <= 0) return null;

    const gold22K = gold24K * (22 / 24);
    const silver =
      (data.silver_gram_in_inr ?? data.silver_gram_in_usd)
        ? (data.silver_gram_in_usd ?? 0) * 83
        : 285;

    return {
      gold24K: Math.round(gold24K * 100) / 100,
      gold22K: Math.round(gold22K * 100) / 100,
      silver: Math.round(silver * 100) / 100,
      platinum: 2850, // GoldPricez doesn't provide platinum; use fallback
      diamond: 150000,
      lastUpdated: new Date().toISOString(),
      source: "api",
    };
  } catch {
    return null;
  }
}

// MetalpriceAPI - International spot, convert to INR
interface MetalPriceApiResponse {
  success: boolean;
  timestamp?: number;
  rates?: {
    USDXAU?: number;
    USDXAG?: number;
    USDXPT?: number;
    USDINR?: number;
  };
}

async function fetchMetalPriceApiRates(): Promise<MetalRates | null> {
  const apiKey = process.env.NEXT_PUBLIC_METAL_PRICE_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=USD&currencies=XAU,XAG,XPT,INR`,
      { cache: "no-store" },
    );
    const data: MetalPriceApiResponse = await res.json();

    if (!data.success || !data.rates) return null;

    const {
      USDXAU = 2650,
      USDXAG = 32,
      USDXPT = 950,
      USDINR = 83,
    } = data.rates;

    const gold24KPerGram = (USDXAU / TROY_OZ_TO_GRAM) * USDINR;
    const gold22KPerGram = gold24KPerGram * (22 / 24);
    const silverPerGram = (USDXAG / TROY_OZ_TO_GRAM) * USDINR;
    const platinumPerGram = (USDXPT / TROY_OZ_TO_GRAM) * USDINR;

    return {
      gold24K: Math.round(gold24KPerGram * 100) / 100,
      gold22K: Math.round(gold22KPerGram * 100) / 100,
      silver: Math.round(silverPerGram * 100) / 100,
      platinum: Math.round(platinumPerGram * 100) / 100,
      diamond: 150000,
      lastUpdated: new Date(
        (data.timestamp || Date.now() / 1000) * 1000,
      ).toISOString(),
      source: "api",
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get("location") || "IN"; // Default India

  // For India: prefer GoldPricez (INR/gram), fallback to MetalpriceAPI, then static
  if (location === "IN") {
    const goldPricezRates = await fetchGoldPricezRates();
    if (goldPricezRates) {
      return NextResponse.json(goldPricezRates);
    }
  }

  const metalPriceRates = await fetchMetalPriceApiRates();
  if (metalPriceRates) {
    return NextResponse.json(metalPriceRates);
  }

  return NextResponse.json(getFallbackRates());
}
