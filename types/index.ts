// ─── Order Status ───────────────────────────────────────────────

export enum OrderStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  PREPARING = "PREPARING",
  READY = "READY",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

// ─── User Roles ─────────────────────────────────────────────────

export enum UserRole {
  ADMIN = "ADMIN",
  KITCHEN = "KITCHEN",
  WAITER = "WAITER",
}

// ─── Table Status ───────────────────────────────────────────────

export enum TableStatus {
  AVAILABLE = "AVAILABLE",
  OCCUPIED = "OCCUPIED",
  RESERVED = "RESERVED",
}

// ─── Restaurant ─────────────────────────────────────────────────

export interface Restaurant {
  id: string;
  name: string;
  logo: string;
  address: string;
  phone: string;
  createdAt: string;
}

// ─── Table ──────────────────────────────────────────────────────

export interface Table {
  id: string;
  restaurantId: string;
  tableNumber: number;
  qrCode: string;
  status: TableStatus;
}

// ─── Category ───────────────────────────────────────────────────

export interface Category {
  id: string;
  restaurantId: string;
  name: string;
  icon?: string;
}

// ─── Food Item ──────────────────────────────────────────────────

export interface FoodItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  image: string;
  price: number;
  available: boolean;
}

// ─── Cart Item ──────────────────────────────────────────────────

export interface CartItem {
  food: FoodItem;
  quantity: number;
  note: string;
}

// ─── Order ──────────────────────────────────────────────────────

export interface Order {
  id: string;
  tableId: string;
  tableNumber: number;
  restaurantId: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  specialInstructions?: string;
  createdAt: string;
}

// ─── Order Item ─────────────────────────────────────────────────

export interface OrderItem {
  id: string;
  orderId: string;
  foodId: string;
  foodName: string;
  quantity: number;
  note: string;
  price: number;
}

// ─── User ───────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
