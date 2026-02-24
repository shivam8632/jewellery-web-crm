"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, getOrders } from "@/lib/storage";
import { Package, ShoppingBag, TrendingUp, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    const products = getProducts();
    const orders = getOrders();
    setStats({
      products: products.length,
      orders: orders.length,
      pendingOrders: orders.filter((o) => o.status === "pending").length,
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="bg-amber-950/20 border-amber-900/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-amber-200/70">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">{stats.products}</div>
            <Link
              href="/admin/products"
              className="text-sm text-amber-400 hover:underline flex items-center gap-1 mt-2"
            >
              Manage <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
        <Card className="bg-amber-950/20 border-amber-900/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-amber-200/70">
              Total Orders
            </CardTitle>
            <ShoppingBag className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">{stats.orders}</div>
            <Link
              href="/admin/orders"
              className="text-sm text-amber-400 hover:underline flex items-center gap-1 mt-2"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
        <Card className="bg-amber-950/20 border-amber-900/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-amber-200/70">
              Pending Orders
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">
              {stats.pendingOrders}
            </div>
            <Link
              href="/admin/orders?status=pending"
              className="text-sm text-amber-400 hover:underline flex items-center gap-1 mt-2"
            >
              View pending <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-amber-950/20 border-amber-900/30">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link
              href="/admin/products/new"
              className="block p-3 rounded-lg border border-amber-900/30 hover:bg-amber-950/30 transition-colors"
            >
              + Add New Product
            </Link>
            <Link
              href="/admin/rates"
              className="block p-3 rounded-lg border border-amber-900/30 hover:bg-amber-950/30 transition-colors"
            >
              Update Metal Rates
            </Link>
            <Link
              href="/admin/banners"
              className="block p-3 rounded-lg border border-amber-900/30 hover:bg-amber-950/30 transition-colors"
            >
              Manage Homepage Banners
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
