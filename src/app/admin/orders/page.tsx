"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getOrders, setOrders } from "@/lib/storage";
import type { Order, OrderStatus } from "@/types";
import { formatPrice } from "@/lib/pricing";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { toast } from "sonner";

const STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
];

function AdminOrdersContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const statusFilter = (searchParams.get("status") as OrderStatus) || null;
  const [orders, setOrdersState] = useState<Order[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOrdersState(getOrders());
  }, []);

  const filtered = orders.filter((o) => {
    const matchStatus = !statusFilter || o.status === statusFilter;
    const matchSearch =
      !search ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search);
    return matchStatus && matchSearch;
  });

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    const updated = orders.map((o) =>
      o.id === orderId
        ? { ...o, status, updatedAt: new Date().toISOString() }
        : o
    );
    setOrders(updated);
    setOrdersState(updated);
    toast.success("Order status updated");
  };

  return (
    <div className="p-8">
      <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold mb-8">
        Orders
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-200/50" />
          <Input
            placeholder="Search by name, order ID, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-black/50 border-amber-900/30"
          />
        </div>
        <div className="flex gap-2">
          <Select
            value={statusFilter || "all"}
            onValueChange={(v) =>
              router.push(v === "all" ? "/admin/orders" : `/admin/orders?status=${v}`)
            }
          >
            <SelectTrigger className="w-40 bg-black/50 border-amber-900/30">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="bg-black border-amber-900/30">
              <SelectItem value="all">All</SelectItem>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-lg border border-amber-900/30 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-amber-900/30 hover:bg-transparent">
              <TableHead className="text-amber-200/70">Order ID</TableHead>
              <TableHead className="text-amber-200/70">Customer</TableHead>
              <TableHead className="text-amber-200/70">Items</TableHead>
              <TableHead className="text-amber-200/70">Total</TableHead>
              <TableHead className="text-amber-200/70">Status</TableHead>
              <TableHead className="text-amber-200/70">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((order) => (
              <TableRow
                key={order.id}
                className="border-amber-900/30 hover:bg-amber-950/20"
              >
                <TableCell className="font-mono text-sm">{order.id}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-sm text-amber-200/70">{order.phone}</p>
                  </div>
                </TableCell>
                <TableCell>{order.items.length} items</TableCell>
                <TableCell className="font-semibold text-amber-400">
                  {formatPrice(order.total)}
                </TableCell>
                <TableCell>
                  <Select
                    value={order.status}
                    onValueChange={(v) =>
                      handleStatusChange(order.id, v as OrderStatus)
                    }
                  >
                    <SelectTrigger className="w-32 bg-black/50 border-amber-900/30 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-amber-900/30">
                      {STATUS_OPTIONS.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-sm text-amber-200/70">
                  {new Date(order.createdAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-amber-200/70">
          No orders found.
        </p>
      )}
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<div className="p-8 animate-pulse">Loading...</div>}>
      <AdminOrdersContent />
    </Suspense>
  );
}
