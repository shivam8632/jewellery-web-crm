"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  TrendingUp,
  Image as ImageIcon,
  LogOut,
  Gem,
} from "lucide-react";
import { getAdminAuth, setAdminAuth } from "@/lib/storage";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/rates", label: "Metal Rates", icon: TrendingUp },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (pathname === "/admin/login") return;

    const auth = getAdminAuth();
    if (!auth) {
      router.replace("/admin/login");
    }
  }, [mounted, pathname, router]);

  const handleLogout = () => {
    setAdminAuth(null);
    router.replace("/admin/login");
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-black">
      <aside className="w-64 border-r border-amber-900/20 bg-amber-950/10 flex flex-col">
        <div className="p-6 border-b border-amber-900/20">
          <Link href="/admin" className="flex items-center gap-2">
            <Gem className="h-8 w-8 text-amber-500" />
            <span className="font-semibold text-white">Admin Panel</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                    ? "bg-amber-600/20 text-amber-400 border border-amber-700/30"
                    : "text-amber-100/70 hover:bg-amber-950/30 hover:text-amber-200"
                  }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-amber-900/20">
          <Link
            href="/"
            className="block text-sm text-amber-200/70 hover:text-amber-400 mb-2"
          >
            ← Back to Store
          </Link>
          <Button
            variant="ghost"
            className="w-full justify-start text-amber-200/70 hover:text-red-400"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
