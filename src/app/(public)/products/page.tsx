"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/storage";
import { seedProducts } from "@/lib/seed-data";
import { setProducts as saveProducts } from "@/lib/storage";
import { useMetalRates } from "@/context/metal-rates-context";
import type { Product, ProductCategory } from "@/types";
import { calculateProductPrice, formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES: { slug: ProductCategory; label: string }[] = [
  { slug: "gold", label: "Gold Jewellery" },
  { slug: "silver", label: "Silver Jewellery" },
  { slug: "diamond", label: "Diamond Jewellery" },
  { slug: "platinum", label: "Platinum Jewellery" },
  { slug: "gemstone", label: "Gemstone Jewellery" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const category = (searchParams.get("category") as ProductCategory) || null;
  const { rates, loading } = useMetalRates();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let prods = getProducts();
    if (prods.length === 0) {
      saveProducts(seedProducts);
      prods = seedProducts;
    }
    setProducts(prods);
  }, []);

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="container px-4 py-12">
      <h1 className="font-[family-name:var(--font-cinzel)] text-3xl md:text-4xl font-bold mb-8">
        {category ? CATEGORIES.find((c) => c.slug === category)?.label : "All Products"}
      </h1>

      <div className="flex flex-wrap gap-2 mb-8">
        <Button asChild variant={!category ? "default" : "outline"} size="sm">
          <Link href="/products">All</Link>
        </Button>
        {CATEGORIES.map((c) => (
          <Button
            key={c.slug}
            asChild
            variant={category === c.slug ? "default" : "outline"}
            size="sm"
          >
            <Link href={`/products?category=${c.slug}`}>{c.label}</Link>
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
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
                {!product.isAvailable && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <Badge variant="secondary">Out of Stock</Badge>
                  </div>
                )}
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
      )}

      {!loading && filtered.length === 0 && (
        <div className="text-center py-16 text-amber-200/70">
          No products found in this category.
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container px-4 py-12 animate-pulse">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
