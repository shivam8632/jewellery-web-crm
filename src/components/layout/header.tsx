"use client";

import Link from "next/link";
import { ShoppingCart, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-900/20 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Gem className="h-8 w-8 text-amber-500" />
          <span className="text-xl text-white">Luxe Jewels</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-amber-100/90 hover:text-amber-400 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-amber-100/90 hover:text-amber-400 transition-colors"
          >
            Products
          </Link>
          <Link
            href="/rates"
            className="text-sm font-medium text-amber-100/90 hover:text-amber-400 transition-colors"
          >
            Live Rates
          </Link>
          <Link
            href="/cart"
            className="relative flex items-center gap-2 text-sm font-medium text-amber-100/90 hover:text-amber-400 transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-black">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>

        <div className="flex md:hidden items-center gap-4">
          <Link href="/cart" className="relative">
            <ShoppingCart className="h-6 w-6 text-amber-100" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-black">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
