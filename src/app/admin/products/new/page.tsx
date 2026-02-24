"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getProducts, setProducts } from "@/lib/storage";
import type { Product, ProductCategory } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const CATEGORIES: ProductCategory[] = [
  "gold",
  "silver",
  "diamond",
  "platinum",
  "gemstone",
];

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "gold" as ProductCategory,
    images: "",
    weight: "",
    metalPurity: "",
    makingCharges: "",
    makingChargesType: "per_gram" as "per_gram" | "percentage",
    stoneCost: "0",
    isAvailable: true,
    isFeatured: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const products = getProducts();
    const product: Product = {
      id: `prod-${Date.now()}`,
      name: form.name,
      description: form.description,
      category: form.category,
      images: form.images ? form.images.split(",").map((s) => s.trim()) : [],
      weight: parseFloat(form.weight) || 0,
      metalPurity: form.metalPurity || "22K",
      makingCharges: parseFloat(form.makingCharges) || 0,
      makingChargesType: form.makingChargesType,
      stoneCost: parseFloat(form.stoneCost) || 0,
      isAvailable: form.isAvailable,
      isFeatured: form.isFeatured,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (product.images.length === 0) {
      product.images = ["https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=600"];
    }

    products.push(product);
    setProducts(products);
    toast.success("Product created");
    router.push("/admin/products");
  };

  return (
    <div className="p-8 max-w-2xl">
      <Link
        href="/admin/products"
        className="flex items-center gap-2 text-amber-400 hover:underline mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-8">
        Add Product
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="bg-black/50 border-amber-900/30 mt-2"
          />
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            className="bg-black/50 border-amber-900/30 mt-2"
            rows={4}
          />
        </div>
        <div>
          <Label htmlFor="category">Category</Label>
          <Select
            value={form.category}
            onValueChange={(v) =>
              setForm((f) => ({ ...f, category: v as ProductCategory }))
            }
          >
            <SelectTrigger className="bg-black/50 border-amber-900/30 mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black border-amber-900/30">
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="images">Image URLs (comma-separated)</Label>
          <Input
            id="images"
            value={form.images}
            onChange={(e) => setForm((f) => ({ ...f, images: e.target.value }))}
            className="bg-black/50 border-amber-900/30 mt-2"
            placeholder="https://..."
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="weight">Weight (grams)</Label>
            <Input
              id="weight"
              type="number"
              step="0.01"
              required
              value={form.weight}
              onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label htmlFor="purity">Metal Purity</Label>
            <Input
              id="purity"
              value={form.metalPurity}
              onChange={(e) =>
                setForm((f) => ({ ...f, metalPurity: e.target.value }))
              }
              className="bg-black/50 border-amber-900/30 mt-2"
              placeholder="22K, 24K, 925..."
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="makingCharges">Making Charges</Label>
            <Input
              id="makingCharges"
              type="number"
              step="0.01"
              value={form.makingCharges}
              onChange={(e) =>
                setForm((f) => ({ ...f, makingCharges: e.target.value }))
              }
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label>Charges Type</Label>
            <Select
              value={form.makingChargesType}
              onValueChange={(v) =>
                setForm((f) => ({
                  ...f,
                  makingChargesType: v as "per_gram" | "percentage",
                }))
              }
            >
              <SelectTrigger className="bg-black/50 border-amber-900/30 mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black border-amber-900/30">
                <SelectItem value="per_gram">Per Gram</SelectItem>
                <SelectItem value="percentage">Percentage</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <Label htmlFor="stoneCost">Stone Cost (₹)</Label>
          <Input
            id="stoneCost"
            type="number"
            value={form.stoneCost}
            onChange={(e) =>
              setForm((f) => ({ ...f, stoneCost: e.target.value }))
            }
            className="bg-black/50 border-amber-900/30 mt-2"
          />
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) =>
                setForm((f) => ({ ...f, isAvailable: e.target.checked }))
              }
              className="rounded"
            />
            Available
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) =>
                setForm((f) => ({ ...f, isFeatured: e.target.checked }))
              }
              className="rounded"
            />
            Featured
          </label>
        </div>
        <div className="flex gap-4">
          <Button
            type="submit"
            className="bg-amber-600 hover:bg-amber-500 text-black"
          >
            Create Product
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/admin/products">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
