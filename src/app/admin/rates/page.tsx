"use client";

import { useEffect, useState } from "react";
import { useMetalRates } from "@/context/metal-rates-context";
import { getAdminSettings, setAdminSettings } from "@/lib/storage";
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import type { MetalRates } from "@/types";

export default function AdminRatesPage() {
  const { rates, loading, refresh } = useMetalRates();
  const [mode, setMode] = useState<"auto" | "manual">("auto");
  const [manualRates, setManualRates] = useState({
    gold24K: "",
    gold22K: "",
    silver: "",
    platinum: "",
    diamond: "",
  });

  useEffect(() => {
    const settings = getAdminSettings();
    if (settings?.metalRateMode === "manual" && settings.manualRates) {
      setMode("manual");
      setManualRates({
        gold24K: String(settings.manualRates.gold24K ?? ""),
        gold22K: String(settings.manualRates.gold22K ?? ""),
        silver: String(settings.manualRates.silver ?? ""),
        platinum: String(settings.manualRates.platinum ?? ""),
        diamond: String(settings.manualRates.diamond ?? ""),
      });
    }
  }, []);

  const handleSaveManual = () => {
    const manual: Partial<MetalRates> = {
      gold24K: parseFloat(manualRates.gold24K) || 0,
      gold22K: parseFloat(manualRates.gold22K) || 0,
      silver: parseFloat(manualRates.silver) || 0,
      platinum: parseFloat(manualRates.platinum) || 0,
      diamond: parseFloat(manualRates.diamond) || 0,
    };
    setAdminSettings({
      metalRateMode: "manual",
      manualRates: manual,
    });
    toast.success("Manual rates saved");
    refresh();
  };

  const handleSwitchToAuto = () => {
    setAdminSettings({ metalRateMode: "auto" });
    setMode("auto");
    toast.success("Switched to live API rates");
    refresh();
  };

  return (
    <div className="p-8">
      <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-8">
        Metal Rate Management
      </h1>

      <Tabs value={mode} onValueChange={(v) => setMode(v as "auto" | "manual")}>
        <TabsList className="bg-amber-950/20 border border-amber-900/30 mb-6">
          <TabsTrigger value="auto">Live API Rates</TabsTrigger>
          <TabsTrigger value="manual">Manual Override</TabsTrigger>
        </TabsList>

        <TabsContent value="auto">
          <div className="flex items-center gap-4 mb-6">
            <Button
              onClick={() => refresh()}
              disabled={loading}
              variant="outline"
              className="border-amber-500/50 text-amber-400"
            >
              <RefreshCw
                className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>
            <p className="text-sm text-amber-200/70">
              Rates are fetched from MetalpriceAPI. Add{" "}
              <code className="bg-amber-950/50 px-1 rounded">
                NEXT_PUBLIC_METAL_PRICE_API_KEY
              </code>{" "}
              to .env for live data.
            </p>
          </div>
          {rates && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="bg-amber-950/20 border-amber-900/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">24K Gold</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-xl font-bold text-amber-400">
                    {formatPrice(rates.gold24K)}
                  </span>
                  <span className="text-amber-200/70 text-sm">/g</span>
                </CardContent>
              </Card>
              <Card className="bg-amber-950/20 border-amber-900/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">22K Gold</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-xl font-bold text-amber-400">
                    {formatPrice(rates.gold22K)}
                  </span>
                  <span className="text-amber-200/70 text-sm">/g</span>
                </CardContent>
              </Card>
              <Card className="bg-amber-950/20 border-amber-900/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Silver</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-xl font-bold text-amber-400">
                    {formatPrice(rates.silver)}
                  </span>
                  <span className="text-amber-200/70 text-sm">/g</span>
                </CardContent>
              </Card>
              <Card className="bg-amber-950/20 border-amber-900/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Platinum</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-xl font-bold text-amber-400">
                    {formatPrice(rates.platinum)}
                  </span>
                  <span className="text-amber-200/70 text-sm">/g</span>
                </CardContent>
              </Card>
              <Card className="bg-amber-950/20 border-amber-900/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Diamond</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-xl font-bold text-amber-400">
                    {formatPrice(rates.diamond)}
                  </span>
                  <span className="text-amber-200/70 text-sm">/ct</span>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="manual">
          <div className="max-w-md space-y-4">
            <p className="text-amber-200/70 text-sm mb-4">
              Override rates manually. These will be used across the site instead
              of API rates.
            </p>
            <div>
              <Label>24K Gold (₹/gram)</Label>
              <Input
                type="number"
                value={manualRates.gold24K}
                onChange={(e) =>
                  setManualRates((f) => ({ ...f, gold24K: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30 mt-2"
              />
            </div>
            <div>
              <Label>22K Gold (₹/gram)</Label>
              <Input
                type="number"
                value={manualRates.gold22K}
                onChange={(e) =>
                  setManualRates((f) => ({ ...f, gold22K: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30 mt-2"
              />
            </div>
            <div>
              <Label>Silver (₹/gram)</Label>
              <Input
                type="number"
                value={manualRates.silver}
                onChange={(e) =>
                  setManualRates((f) => ({ ...f, silver: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30 mt-2"
              />
            </div>
            <div>
              <Label>Platinum (₹/gram)</Label>
              <Input
                type="number"
                value={manualRates.platinum}
                onChange={(e) =>
                  setManualRates((f) => ({ ...f, platinum: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30 mt-2"
              />
            </div>
            <div>
              <Label>Diamond (₹/carat)</Label>
              <Input
                type="number"
                value={manualRates.diamond}
                onChange={(e) =>
                  setManualRates((f) => ({ ...f, diamond: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30 mt-2"
              />
            </div>
            <div className="flex gap-4">
              <Button
                onClick={handleSaveManual}
                className="bg-amber-600 hover:bg-amber-500 text-black"
              >
                Save Manual Rates
              </Button>
              <Button variant="outline" onClick={handleSwitchToAuto}>
                Switch to API
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
