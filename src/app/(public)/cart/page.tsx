"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { useMetalRates } from "@/context/metal-rates-context";
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, gst, total } = useCart();
  const { rates } = useMetalRates();

  if (items.length === 0) {
    return (
      <div className="container px-4 py-16 text-center">
        <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-4">
          Your Cart is Empty
        </h1>
        <p className="text-amber-200/70 mb-8">
          Discover our exquisite collection and add something special.
        </p>
        <Button asChild className="bg-amber-600 hover:bg-amber-500 text-black">
          <Link href="/products">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container px-4 py-12">
      <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 p-4 rounded-lg border border-amber-900/30 bg-amber-950/10"
            >
              <div className="relative w-24 h-24 flex-shrink-0 rounded overflow-hidden">
                <Image
                  src={item.images[0] || "/placeholder.jpg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white truncate">{item.name}</h3>
                <p className="text-sm text-amber-200/70">
                  {item.weight}g • {item.metalPurity} • Qty: {item.quantity}
                </p>
                <p className="text-amber-400 font-semibold mt-1">
                  {formatPrice(item.calculatedPrice)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center border border-amber-900/30 rounded">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center text-sm">{item.quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-400 hover:text-red-300"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="p-6 rounded-lg border border-amber-900/30 bg-amber-950/20 sticky top-24">
            <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-amber-200/70">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-200/70">GST (3%)</span>
                <span>{formatPrice(gst)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-2 border-t border-amber-900/30">
                <span>Total</span>
                <span className="text-amber-400">{formatPrice(total)}</span>
              </div>
            </div>
            {rates && (
              <p className="text-xs text-amber-200/50 mt-4">
                Metal rates as of: {rates.lastUpdated ? new Date(rates.lastUpdated).toLocaleString() : "—"}
              </p>
            )}
            <Button
              asChild
              className="w-full mt-6 bg-amber-600 hover:bg-amber-500 text-black font-semibold"
            >
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
            <Button asChild variant="outline" className="w-full mt-2 border-amber-500/50">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
