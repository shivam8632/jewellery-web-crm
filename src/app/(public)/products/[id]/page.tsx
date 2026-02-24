"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/storage";
import { useMetalRates } from "@/context/metal-rates-context";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/pricing";
import { getMetalRateForProduct } from "@/lib/metal-rates";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

const GST_RATE = 0.03;

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { rates, loading } = useMetalRates();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const prods = getProducts();
    const p = prods.find((x) => x.id === id);
    setProduct(p || null);
  }, [id]);

  if (!product) {
    return (
      <div className="container px-4 py-12">
        <Skeleton className="h-96 w-full rounded-lg" />
        <div className="mt-8">
          <Skeleton className="h-8 w-48 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    );
  }

  const metalRate = rates
    ? getMetalRateForProduct(rates, product.metalPurity, product.category)
    : 0;
  const metalCost =
    ["gold", "silver", "platinum"].includes(product.category) && rates
      ? metalRate * product.weight * quantity
      : 0;
  const makingCharges =
    product.makingChargesType === "per_gram"
      ? product.makingCharges * product.weight * quantity
      : metalCost * (product.makingCharges / 100);
  const stoneCost = (product.stoneCost || 0) * quantity;
  const subtotal = metalCost + makingCharges + stoneCost;
  const gst = subtotal * GST_RATE;
  const total = subtotal + gst;

  const handleAddToCart = () => {
    if (!rates) return;
    addItem(product, quantity, rates);
    toast.success("Added to cart");
  };

  const handleBuyNow = () => {
    if (!rates) return;
    addItem(product, quantity, rates);
    router.push("/checkout");
  };

  return (
    <div className="container px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border border-amber-900/30 bg-amber-950/20">
            <Image
              src={product.images[selectedImage] || product.images[0] || "/placeholder.jpg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 flex-shrink-0 rounded border-2 overflow-hidden ${selectedImage === i ? "border-amber-500" : "border-amber-900/30"
                    }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <Badge variant="secondary" className="mb-4">
            {product.category}
          </Badge>
          <h1 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold text-white mb-4">
            {product.name}
          </h1>
          <p className="text-amber-100/80 mb-6">{product.description}</p>

          <div className="space-y-4 mb-8 p-4 rounded-lg bg-amber-950/20 border border-amber-900/30">
            <div className="flex justify-between">
              <span className="text-amber-200/70">Weight</span>
              <span>{product.weight}g</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-200/70">Metal Purity</span>
              <span>{product.metalPurity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-200/70">Making Charges</span>
              <span>
                {product.makingChargesType === "per_gram"
                  ? `${formatPrice(product.makingCharges)}/g`
                  : `${product.makingCharges}%`}
              </span>
            </div>
            {product.stoneDetails && product.stoneDetails.length > 0 && (
              <div className="flex justify-between">
                <span className="text-amber-200/70">Stone Details</span>
                <span>
                  {product.stoneDetails.map((s) => s.name).join(", ")}
                </span>
              </div>
            )}
          </div>

          {rates && (
            <div className="space-y-2 mb-8 p-4 rounded-lg bg-black/50 border border-amber-900/30">
              <h3 className="font-semibold text-amber-400">Price Breakdown</h3>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span>Metal ({product.metalPurity} × {product.weight}g)</span>
                  <span>{formatPrice(metalCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Making Charges</span>
                  <span>{formatPrice(makingCharges)}</span>
                </div>
                {stoneCost > 0 && (
                  <div className="flex justify-between">
                    <span>Stone Cost</span>
                    <span>{formatPrice(stoneCost)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST (3%)</span>
                  <span>{formatPrice(gst)}</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t border-amber-900/30">
                  <span>Total</span>
                  <span className="text-amber-400">{formatPrice(total)}</span>
                </div>
              </div>
              <p className="text-xs text-amber-200/50 mt-2">
                Metal rate used: {formatPrice(metalRate)}/g (Last updated:{" "}
                {rates.lastUpdated ? new Date(rates.lastUpdated).toLocaleString() : "—"})
              </p>
            </div>
          )}

          <div className="flex items-center gap-4 mb-6">
            <span className="text-amber-200/70">Quantity:</span>
            <div className="flex items-center border border-amber-900/30 rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </Button>
              <span className="w-12 text-center">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </Button>
            </div>
          </div>

          <p className="text-sm text-amber-200/60 mb-4">
            Estimated delivery: 5-7 business days
          </p>

          <div className="flex gap-4">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-500 text-black font-semibold flex-1"
              onClick={handleAddToCart}
              disabled={!product.isAvailable || loading}
            >
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-amber-500/50 text-amber-400 flex-1"
              onClick={handleBuyNow}
              disabled={!product.isAvailable || loading}
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
