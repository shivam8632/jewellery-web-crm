"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  type FormState = Omit<Partial<Product>, "images"> & { images: string };
  const [form, setForm] = useState<FormState | null>(null);

  const updateForm = (updates: Partial<FormState>) => {
    setForm((f) => (f ? { ...f, ...updates } : null));
  };

  useEffect(() => {
    const products = getProducts();
    const product = products.find((p) => p.id === id);
    if (product) {
      setForm({
        ...product,
        images: product.images.join(", "),
      });
    } else {
      setForm(null);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;

    const products = getProducts();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) {
      toast.error("Product not found");
      return;
    }

    const images = form.images
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const updated: Product = {
      ...products[idx],
      name: form.name!,
      description: form.description!,
      category: form.category!,
      images: images.length > 0 ? images : products[idx].images,
      weight: form.weight!,
      metalPurity: form.metalPurity || "22K",
      makingCharges: form.makingCharges!,
      makingChargesType: form.makingChargesType!,
      stoneCost: form.stoneCost || 0,
      isAvailable: form.isAvailable ?? true,
      isFeatured: form.isFeatured ?? false,
      updatedAt: new Date().toISOString(),
    };

    products[idx] = updated;
    setProducts(products);
    toast.success("Product updated");
    router.push("/admin/products");
  };

  if (!form) {
    return (
      <div className="p-8">
        <p className="text-amber-200/70">Product not found.</p>
        <Link href="/admin/products" className="text-amber-400 hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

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
        Edit Product
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            required
            value={form.name || ""}
            onChange={(e) => updateForm({ name: e.target.value })}
            className="bg-black/50 border-amber-900/30 mt-2"
          />
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={form.description || ""}
            onChange={(e) => updateForm({ description: e.target.value })}
            className="bg-black/50 border-amber-900/30 mt-2"
            rows={4}
          />
        </div>
        <div>
          <Label htmlFor="category">Category</Label>
          <Select
            value={form.category}
            onValueChange={(v) => updateForm({ category: v as ProductCategory })}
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
            onChange={(e) => updateForm({ images: e.target.value })}
            className="bg-black/50 border-amber-900/30 mt-2"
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
              value={form.weight ?? ""}
              onChange={(e) => updateForm({ weight: parseFloat(e.target.value) })}
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label htmlFor="purity">Metal Purity</Label>
            <Input
              id="purity"
              value={form.metalPurity || ""}
              onChange={(e) => updateForm({ metalPurity: e.target.value })}
              className="bg-black/50 border-amber-900/30 mt-2"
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
              value={form.makingCharges ?? ""}
              onChange={(e) =>
                updateForm({
                  makingCharges: parseFloat(e.target.value),
                })
              }
              className="bg-black/50 border-amber-900/30 mt-2"
            />
          </div>
          <div>
            <Label>Charges Type</Label>
            <Select
              value={form.makingChargesType}
              onValueChange={(v) =>
                updateForm({
                  makingChargesType: v as "per_gram" | "percentage",
                })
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
            value={form.stoneCost ?? ""}
            onChange={(e) =>
              updateForm({ stoneCost: parseFloat(e.target.value) })
            }
            className="bg-black/50 border-amber-900/30 mt-2"
          />
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isAvailable ?? true}
              onChange={(e) =>
                updateForm({ isAvailable: e.target.checked })
              }
              className="rounded"
            />
            Available
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isFeatured ?? false}
              onChange={(e) =>
                updateForm({ isFeatured: e.target.checked })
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
            Save Changes
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/admin/products">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
