"use client";

import { useMetalRates } from "@/context/metal-rates-context";
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, TrendingUp, TrendingDown } from "lucide-react";

export default function RatesPage() {
  const { rates, loading, error, refresh, lastUpdated } = useMetalRates();

  return (
    <div className="container px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
        <div>
          <h1 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold">
            Live Metal & Stone Rates
          </h1>
          <p className="text-amber-200/70 mt-2">
            Real-time precious metal prices per gram (INR). Rates update daily from live market data.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            onClick={() => refresh()}
            disabled={loading}
            variant="outline"
            className="border-amber-500/50 text-amber-400"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          {lastUpdated && (
            <p className="text-sm text-amber-200/50">
              Updated: {new Date(lastUpdated).toLocaleString()}
            </p>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-amber-950/30 border border-amber-800/50 text-amber-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-lg" />
          ))}
        </div>
      ) : rates ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RateCard
            title="24K Gold"
            rate={rates.gold24K}
            unit="/ gram"
            change={rates.change24h?.gold24K}
          />
          <RateCard
            title="22K Gold"
            rate={rates.gold22K}
            unit="/ gram"
            change={rates.change24h?.gold22K}
          />
          <RateCard
            title="Silver"
            rate={rates.silver}
            unit="/ gram"
            change={rates.change24h?.silver}
          />
          <RateCard
            title="Platinum"
            rate={rates.platinum}
            unit="/ gram"
            change={rates.change24h?.platinum}
          />
          <RateCard
            title="Diamond"
            rate={rates.diamond}
            unit="/ carat"
          />
        </div>
      ) : null}

      <div className="mt-12 p-6 rounded-lg bg-amber-950/20 border border-amber-900/30">
        <h3 className="font-semibold text-amber-400 mb-2">Pricing Formula</h3>
        <p className="text-sm text-amber-200/80">
          Final Price = (Metal Rate × Weight) + Making Charges + Stone Cost + GST (3%)
        </p>
        <p className="text-xs text-amber-200/50 mt-2">
          Product prices on our website are calculated dynamically using these live rates (India, INR per gram).
          {rates?.source === "manual" ? " Currently using admin-set rates." : " Rates are fetched from live market APIs."}
        </p>
        <p className="text-xs text-amber-200/40 mt-2">
          Data source:{" "}
          <a href="https://goldpricez.com" target="_blank" rel="nofollow noopener" className="text-amber-400/80 hover:underline">
            GoldPriceZ.com
          </a>
          {" "}| MetalpriceAPI
        </p>
      </div>
    </div>
  );
}

function RateCard({
  title,
  rate,
  unit,
  change,
}: {
  title: string;
  rate: number;
  unit: string;
  change?: number;
}) {
  return (
    <Card className="bg-amber-950/20 border-amber-900/30">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-amber-100">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-amber-400">
            {formatPrice(rate)}
          </span>
          <span className="text-amber-200/70 text-sm">{unit}</span>
        </div>
        {change !== undefined && (
          <div
            className={`flex items-center gap-1 mt-2 text-sm ${change >= 0 ? "text-green-400" : "text-red-400"
              }`}
          >
            {change >= 0 ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>{change >= 0 ? "+" : ""}{change.toFixed(2)}%</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
