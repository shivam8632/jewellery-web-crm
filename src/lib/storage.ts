"use client";

import type {
  Product,
  Order,
  HomeBanner,
  AdminSettings,
  MetalRates,
} from "@/types";

const STORAGE_KEYS = {
  PRODUCTS: "jewellery_products",
  ORDERS: "jewellery_orders",
  BANNERS: "jewellery_banners",
  ADMIN_SETTINGS: "jewellery_admin_settings",
  ADMIN_AUTH: "jewellery_admin_auth",
  FEATURED_IDS: "jewellery_featured_ids",
} as const;

export function getProducts(): Product[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function setProducts(products: Product[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function setOrders(orders: Order[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

export function getBanners(): HomeBanner[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BANNERS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function setBanners(banners: HomeBanner[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.BANNERS, JSON.stringify(banners));
}

export function getAdminSettings(): AdminSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ADMIN_SETTINGS);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setAdminSettings(settings: AdminSettings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.ADMIN_SETTINGS, JSON.stringify(settings));
}

export function getAdminAuth(): { email: string; token: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setAdminAuth(
  auth: { email: string; token: string } | null,
): void {
  if (typeof window === "undefined") return;
  if (auth) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify(auth));
  } else {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
  }
}

export function getFeaturedProductIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FEATURED_IDS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function setFeaturedProductIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.FEATURED_IDS, JSON.stringify(ids));
}
