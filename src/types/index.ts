// Product & Store Types
export type ProductCategory =
  | "gold"
  | "silver"
  | "diamond"
  | "platinum"
  | "gemstone";

export interface StoneDetail {
  name: string;
  weight?: number; // in carats
  quantity?: number;
  quality?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  images: string[];
  weight: number; // in grams
  metalPurity: string; // e.g., "24K", "22K", "925"
  makingCharges: number; // per gram or percentage
  makingChargesType: "per_gram" | "percentage";
  stoneDetails?: StoneDetail[];
  stoneCost: number;
  isAvailable: boolean;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem extends Product {
  quantity: number;
  metalRateAtAdd: number; // Rate per gram when added
  calculatedPrice: number;
}

// Metal Rates
export interface MetalRates {
  gold24K: number; // per gram in INR
  gold22K: number;
  silver: number;
  platinum: number;
  diamond: number; // per carat - fallback when no API
  lastUpdated: string;
  source: "api" | "manual";
  change24h?: {
    gold24K?: number;
    gold22K?: number;
    silver?: number;
    platinum?: number;
  };
}

// Order Types
export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered";

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  total: number;
  status: OrderStatus;
  metalRatesSnapshot: MetalRates;
  createdAt: string;
  updatedAt: string;
}

// Admin Types
export interface AdminUser {
  id: string;
  email: string;
  passwordHash: string; // In real app - for demo we store plain (insecure)
}

export interface HomeBanner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  isActive: boolean;
}

export interface AdminSettings {
  metalRateMode: "auto" | "manual";
  manualRates?: Partial<MetalRates>;
}
