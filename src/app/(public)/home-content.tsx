"use client";

import Link from "next/link";
import Image from "next/image";
import { useMetalRates } from "@/context/metal-rates-context";
import * as storage from "@/lib/storage";
import { seedProducts, seedBanners } from "@/lib/seed-data";
import { useEffect, useState } from "react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/lib/pricing";
import { calculateProductPrice } from "@/lib/pricing";

const CATEGORIES = [
  { slug: "gold", label: "Gold", icon: "🥇" },
  { slug: "silver", label: "Silver", icon: "🥈" },
  { slug: "diamond", label: "Diamond", icon: "💎" },
  { slug: "platinum", label: "Platinum", icon: "⚪" },
  { slug: "gemstone", label: "Gemstone", icon: "💠" },
];

export function HomeContent() {
  const { rates, loading } = useMetalRates();
  const [products, setProducts] = useState<Product[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    let prods = storage.getProducts();
    if (prods.length === 0) {
      storage.setProducts(seedProducts);
      storage.setBanners(seedBanners);
      prods = seedProducts;
    }
    setProducts(prods);
    const featuredIds = ["prod-1", "prod-2", "prod-4", "prod-6"];
    setFeatured(prods.filter((p) => p.isFeatured || featuredIds.includes(p.id)).slice(0, 4));
  }, []);

  return (
    <>
      <RateTicker loading={loading} rates={rates} />
      <FeaturedProducts products={featured} rates={rates} loading={loading} />
      <CategoriesSection />
      <TrendingSection products={products} rates={rates} loading={loading} />
    </>
  );
}

function RateTicker({
  loading,
  rates,
}: {
  loading: boolean;
  rates: { gold24K: number; gold22K: number; silver: number } | null;
}) {
  if (loading) return null;
  if (!rates) return null;

  return (
    <section className="border-y border-amber-900/30 bg-amber-950/20 py-3">
      <div className="container px-4">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-amber-200/70">24K Gold:</span>
            <span className="font-semibold text-amber-400">{formatPrice(rates.gold24K)}/g</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-amber-200/70">22K Gold:</span>
            <span className="font-semibold text-amber-400">{formatPrice(rates.gold22K)}/g</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-amber-200/70">Silver:</span>
            <span className="font-semibold text-amber-400">{formatPrice(rates.silver)}/g</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts({
  products,
  rates,
  loading,
}: {
  products: Product[];
  rates: import("@/types").MetalRates | null;
  loading: boolean;
}) {
  if (products.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="container px-4">
        <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold text-center mb-12">
          Featured Collection
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg border border-amber-900/30 bg-amber-950/20">
                <Image
                  src={product.images[0] || "/placeholder.jpg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-amber-200/70 text-sm mt-1">
                  {product.weight}g • {product.metalPurity}
                </p>
                {rates && (
                  <p className="text-amber-400 font-semibold mt-2">
                    {formatPrice(calculateProductPrice(product, rates))}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild variant="outline" className="border-amber-500/50 text-amber-400">
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="py-16 bg-amber-950/10">
      <div className="container px-4">
        <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold text-center mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="flex flex-col items-center justify-center p-6 rounded-lg border border-amber-900/30 bg-black/50 hover:bg-amber-950/30 hover:border-amber-700/50 transition-all"
            >
              <span className="text-3xl mb-2">{cat.icon}</span>
              <span className="font-medium text-amber-100">{cat.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrendingSection({
  products,
  rates,
  loading,
}: {
  products: Product[];
  rates: import("@/types").MetalRates | null;
  loading: boolean;
}) {
  const trending = products.slice(0, 4);

  if (trending.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="container px-4">
        <h2 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold text-center mb-12">
          Trending Now
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trending.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg border border-amber-900/30 bg-amber-950/20">
                <Image
                  src={product.images[0] || "/placeholder.jpg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors">
                  {product.name}
                </h3>
                {rates && (
                  <p className="text-amber-400 font-semibold mt-2">
                    {formatPrice(calculateProductPrice(product, rates))}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
