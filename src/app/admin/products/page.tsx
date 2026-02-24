"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts, setProducts } from "@/lib/storage";
import { seedProducts } from "@/lib/seed-data";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminProductsPage() {
  const [products, setProductsState] = useState<Product[]>([]);

  useEffect(() => {
    let prods = getProducts();
    if (prods.length === 0) {
      setProducts(seedProducts);
      prods = seedProducts;
    }
    setProductsState(prods);
  }, []);

  const handleDelete = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    setProductsState(updated);
    toast.success("Product deleted");
  };

  const toggleAvailability = (product: Product) => {
    const updated = products.map((p) =>
      p.id === product.id ? { ...p, isAvailable: !p.isAvailable } : p
    );
    setProducts(updated);
    setProductsState(updated);
    toast.success(
      product.isAvailable ? "Product disabled" : "Product enabled"
    );
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold">
          Products
        </h1>
        <Button asChild className="bg-amber-600 hover:bg-amber-500 text-black">
          <Link href="/admin/products/new">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Link>
        </Button>
      </div>

      <div className="rounded-lg border border-amber-900/30 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-amber-900/30 hover:bg-transparent">
              <TableHead className="text-amber-200/70">Image</TableHead>
              <TableHead className="text-amber-200/70">Name</TableHead>
              <TableHead className="text-amber-200/70">Category</TableHead>
              <TableHead className="text-amber-200/70">Weight</TableHead>
              <TableHead className="text-amber-200/70">Status</TableHead>
              <TableHead className="text-amber-200/70 w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow
                key={product.id}
                className="border-amber-900/30 hover:bg-amber-950/20"
              >
                <TableCell>
                  <div className="relative w-12 h-12 rounded overflow-hidden">
                    <Image
                      src={product.images[0] || "/placeholder.jpg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{product.category}</Badge>
                </TableCell>
                <TableCell>{product.weight}g</TableCell>
                <TableCell>
                  <Badge
                    variant={product.isAvailable ? "default" : "secondary"}
                  >
                    {product.isAvailable ? "Active" : "Disabled"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="bg-black border-amber-900/30"
                    >
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/products/${product.id}`}>
                          <Pencil className="h-4 w-4 mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => toggleAvailability(product)}
                      >
                        {product.isAvailable ? "Disable" : "Enable"}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDelete(product.id)}
                        className="text-red-400"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
