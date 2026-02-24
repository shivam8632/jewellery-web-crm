import type { Product, MetalRates, CartItem } from "@/types";
import { getMetalRateForProduct } from "./metal-rates";

const GST_RATE = 0.03; // 3% GST on jewellery

export function calculateProductPrice(
  product: Product,
  rates: MetalRates,
): number {
  const metalRate = getMetalRateForProduct(
    rates,
    product.metalPurity,
    product.category,
  );

  let metalCost = 0;
  if (["gold", "silver", "platinum"].includes(product.category)) {
    metalCost = metalRate * product.weight;
  }

  let makingCharges = 0;
  if (product.makingChargesType === "per_gram") {
    makingCharges = product.makingCharges * product.weight;
  } else {
    makingCharges = metalCost * (product.makingCharges / 100);
  }

  const stoneCost = product.stoneCost || 0;
  const subtotal = metalCost + makingCharges + stoneCost;
  const gst = subtotal * GST_RATE;
  return Math.round((subtotal + gst) * 100) / 100;
}

export function calculateCartItemPrice(
  item: CartItem,
  rates: MetalRates,
): number {
  const metalRate = getMetalRateForProduct(
    rates,
    item.metalPurity,
    item.category,
  );

  let metalCost = 0;
  if (["gold", "silver", "platinum"].includes(item.category)) {
    metalCost = metalRate * item.weight * item.quantity;
  }

  let makingCharges = 0;
  if (item.makingChargesType === "per_gram") {
    makingCharges = item.makingCharges * item.weight * item.quantity;
  } else {
    makingCharges = metalCost * (item.makingCharges / 100);
  }

  const stoneCost = (item.stoneCost || 0) * item.quantity;
  const subtotal = metalCost + makingCharges + stoneCost;
  const gst = subtotal * GST_RATE;
  return Math.round((subtotal + gst) * 100) / 100;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
