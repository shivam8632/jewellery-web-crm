"use client";

import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { CartItem, Product, MetalRates } from "@/types";
import { calculateCartItemPrice } from "@/lib/pricing";
import { getProducts } from "@/lib/storage";

const CART_KEY = "jewellery_cart";

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number, rates: MetalRates) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  gst: number;
  total: number;
  setRates: (rates: MetalRates) => void;
  recalculate: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function CartProvider({
  children,
  rates,
}: {
  children: ReactNode;
  rates: MetalRates;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [currentRates, setCurrentRates] = useState<MetalRates>(rates);

  useEffect(() => {
    setItems(loadCart());
  }, []);

  useEffect(() => {
    setCurrentRates(rates);
  }, [rates]);

  const recalculate = useCallback(() => {
    setItems((prev) => {
      const updated = prev.map((item) => ({
        ...item,
        calculatedPrice: calculateCartItemPrice(item, currentRates),
        metalRateAtAdd: currentRates.gold22K,
      }));
      saveCart(updated);
      return updated;
    });
  }, [currentRates]);

  useEffect(() => {
    if (items.length > 0) {
      const updated = items.map((item) => ({
        ...item,
        calculatedPrice: calculateCartItemPrice(item, currentRates),
        metalRateAtAdd: currentRates.gold22K,
      }));
      setItems(updated);
      saveCart(updated);
    }
  }, [currentRates.gold24K, currentRates.gold22K, currentRates.silver, currentRates.platinum]);

  const addItem = useCallback(
    (product: Product, quantity: number, rates: MetalRates) => {
      const metalRate =
        product.category === "gold"
          ? product.metalPurity.includes("24")
            ? rates.gold24K
            : rates.gold22K
          : product.category === "silver"
            ? rates.silver
            : product.category === "platinum"
              ? rates.platinum
              : rates.gold22K;

      const cartItem: CartItem = {
        ...product,
        quantity,
        metalRateAtAdd: metalRate,
        calculatedPrice: calculateCartItemPrice(
          { ...product, quantity, metalRateAtAdd: metalRate, calculatedPrice: 0 },
          rates
        ),
      };

      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        let newItems: CartItem[];
        if (existing) {
          newItems = prev.map((i) =>
            i.id === product.id
              ? {
                ...cartItem,
                quantity: i.quantity + quantity,
                calculatedPrice: calculateCartItemPrice(
                  { ...cartItem, quantity: i.quantity + quantity },
                  rates
                ),
              }
              : i
          );
        } else {
          newItems = [...prev, cartItem];
        }
        saveCart(newItems);
        return newItems;
      });
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => {
      const newItems = prev.filter((i) => i.id !== productId);
      saveCart(newItems);
      return newItems;
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(productId);
        return;
      }
      setItems((prev) => {
        const newItems = prev.map((i) =>
          i.id === productId
            ? {
              ...i,
              quantity,
              calculatedPrice: calculateCartItemPrice(
                { ...i, quantity },
                currentRates
              ),
            }
            : i
        );
        saveCart(newItems);
        return newItems;
      });
    },
    [removeItem, currentRates]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    saveCart([]);
  }, []);

  const subtotal = items.reduce((s, i) => s + i.calculatedPrice / 1.03, 0);
  const gst = items.reduce((s, i) => s + i.calculatedPrice * 0.03 / 1.03, 0);
  const total = items.reduce((s, i) => s + i.calculatedPrice, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems: items.reduce((s, i) => s + i.quantity, 0),
        subtotal,
        gst,
        total,
        setRates: setCurrentRates,
        recalculate,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
