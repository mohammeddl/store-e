import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Deterministic price formatting (no Intl → no SSR/client hydration drift). */
export function formatPrice(price: number) {
  return `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} MAD`;
}
