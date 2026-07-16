import { clsx, type ClassValue } from "clsx";
import { OrderStatus } from "@/types";

/**
 * Merges class names conditionally.
 * Wrapper around clsx for Tailwind-friendly classname composition.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Formats a number as a currency string (USD).
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/**
 * Truncates text to a maximum length with ellipsis.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/**
 * Returns Tailwind color classes for each order status.
 */
export function getStatusColor(status: OrderStatus): {
  bg: string;
  text: string;
  dot: string;
} {
  const colors: Record<OrderStatus, { bg: string; text: string; dot: string }> =
    {
      [OrderStatus.PENDING]: {
        bg: "bg-amber-500/10",
        text: "text-amber-500",
        dot: "bg-amber-500",
      },
      [OrderStatus.ACCEPTED]: {
        bg: "bg-blue-500/10",
        text: "text-blue-500",
        dot: "bg-blue-500",
      },
      [OrderStatus.PREPARING]: {
        bg: "bg-violet-500/10",
        text: "text-violet-500",
        dot: "bg-violet-500",
      },
      [OrderStatus.READY]: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-500",
        dot: "bg-emerald-500",
      },
      [OrderStatus.COMPLETED]: {
        bg: "bg-green-500/10",
        text: "text-green-500",
        dot: "bg-green-500",
      },
      [OrderStatus.CANCELLED]: {
        bg: "bg-red-500/10",
        text: "text-red-500",
        dot: "bg-red-500",
      },
    };

  return colors[status];
}

/**
 * Generates a random order ID for demo purposes.
 */
export function generateOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}
