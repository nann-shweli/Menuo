import { OrderStatus } from "@/types";

// ─── App Metadata ───────────────────────────────────────────────

export const APP_NAME = "Menuo";
export const APP_DESCRIPTION =
  "Smart restaurant self-ordering system. Scan, browse, order.";

// ─── API ────────────────────────────────────────────────────────

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

// ─── Order Status Configuration ─────────────────────────────────

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: "Order Placed",
  [OrderStatus.ACCEPTED]: "Accepted",
  [OrderStatus.PREPARING]: "Preparing",
  [OrderStatus.READY]: "Ready for Pickup",
  [OrderStatus.COMPLETED]: "Completed",
  [OrderStatus.CANCELLED]: "Cancelled",
};

export const ORDER_STATUS_DESCRIPTIONS: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: "Your order has been placed and is waiting for confirmation.",
  [OrderStatus.ACCEPTED]: "The kitchen has accepted your order.",
  [OrderStatus.PREPARING]: "Your food is being prepared with care.",
  [OrderStatus.READY]: "Your order is ready! Please pick it up.",
  [OrderStatus.COMPLETED]: "Order completed. Enjoy your meal!",
  [OrderStatus.CANCELLED]: "This order has been cancelled.",
};

/**
 * The progression of order statuses (excluding CANCELLED).
 * Used by the OrderStatusStepper component.
 */
export const ORDER_STATUS_STEPS: OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.ACCEPTED,
  OrderStatus.PREPARING,
  OrderStatus.READY,
  OrderStatus.COMPLETED,
];

// ─── Cart ───────────────────────────────────────────────────────

export const MAX_QUANTITY = 20;
export const MIN_QUANTITY = 1;

// ─── Default Restaurant ID ──────────────────────────────────────

export const DEFAULT_RESTAURANT_ID = "restaurant-1";
