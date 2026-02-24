"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { useMetalRates } from "@/context/metal-rates-context";
import { setOrders, getOrders } from "@/lib/storage";
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, gst, total, clearCart } = useCart();
  const { rates } = useMetalRates();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!rates) {
      toast.error("Unable to process. Please try again.");
      return;
    }

    setLoading(true);
    try {
      const order = {
        id: `ord-${Date.now()}`,
        ...form,
        items,
        subtotal,
        gst,
        total,
        status: "pending" as const,
        metalRatesSnapshot: rates,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const orders = getOrders();
      orders.unshift(order);
      setOrders(orders);

      clearCart();
      toast.success("Order placed successfully!");
      router.push("/");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <div className="container px-4 py-16 text-center">
        <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-4">
          No Items in Cart
        </h1>
        <p className="text-amber-200/70 mb-8">
          Add items to your cart before checkout.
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
        Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Customer Details</h2>
          <div className="grid gap-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                required
                value={form.customerName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, customerName: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30"
              />
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                required
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  required
                  value={form.city}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, city: e.target.value }))
                  }
                  className="bg-black/50 border-amber-900/30"
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  required
                  value={form.state}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, state: e.target.value }))
                  }
                  className="bg-black/50 border-amber-900/30"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="pincode"
                required
                value={form.pincode}
                onChange={(e) =>
                  setForm((f) => ({ ...f, pincode: e.target.value }))
                }
                className="bg-black/50 border-amber-900/30"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4 p-6 rounded-lg border border-amber-900/30 bg-amber-950/20">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden">
                  <Image
                    src={item.images[0] || "/placeholder.jpg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{item.name}</p>
                  <p className="text-sm text-amber-200/70">
                    Qty: {item.quantity} × {formatPrice(item.calculatedPrice / item.quantity)}
                  </p>
                </div>
                <span className="font-semibold text-amber-400">
                  {formatPrice(item.calculatedPrice)}
                </span>
              </div>
            ))}
            <div className="pt-4 border-t border-amber-900/30 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-amber-200/70">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-amber-200/70">GST (3%)</span>
                <span>{formatPrice(gst)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-2">
                <span>Total</span>
                <span className="text-amber-400">{formatPrice(total)}</span>
              </div>
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-500 text-black font-semibold"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
