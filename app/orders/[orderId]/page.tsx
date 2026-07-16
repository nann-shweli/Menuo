"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { ArrowLeft, PartyPopper, Clock, UtensilsCrossed } from "lucide-react";
import { OrderStatus } from "@/types";
import OrderStatusStepper from "@/components/order/OrderStatusStepper";
import Button from "@/components/ui/Button";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import { formatPrice, cn, getStatusColor } from "@/lib/utils";
import { DEFAULT_RESTAURANT_ID } from "@/lib/constants";

// Simulated order data (in a real app this comes from API)
const mockOrderDetails = {
  items: [
    { name: "Margherita Pizza", quantity: 1, price: 16.0 },
    { name: "Spaghetti Carbonara", quantity: 2, price: 17.0 },
    { name: "Fresh Lemonade", quantity: 2, price: 5.5 },
  ],
  tableNumber: 5,
  totalPrice: 61.0,
  createdAt: new Date().toISOString(),
};

export default function OrderTrackingPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = use(params);
  const [status, setStatus] = useState<OrderStatus>(OrderStatus.PENDING);

  // Simulate status progression for demo
  useEffect(() => {
    const statuses = [
      OrderStatus.PENDING,
      OrderStatus.ACCEPTED,
      OrderStatus.PREPARING,
      OrderStatus.READY,
    ];

    let currentIdx = 0;

    const interval = setInterval(() => {
      currentIdx++;
      if (currentIdx < statuses.length) {
        setStatus(statuses[currentIdx]);
      } else {
        clearInterval(interval);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const statusColor = getStatusColor(status);
  const order = mockOrderDetails;

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 animate-fade-in">
        <Link
          href={`/menu/${DEFAULT_RESTAURANT_ID}`}
          className="flex items-center justify-center h-9 w-9 rounded-xl border border-border text-muted hover:text-foreground hover:bg-surface-hover transition-colors"
          aria-label="Back to menu"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Order Tracking</h1>
          <p className="text-xs text-muted font-mono">{orderId}</p>
        </div>
      </div>

      {/* Status Banner */}
      <div
        className={cn(
          "rounded-2xl p-5 mb-6 text-center animate-fade-in-up",
          statusColor.bg
        )}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          {status === OrderStatus.READY ? (
            <PartyPopper className={cn("h-6 w-6", statusColor.text)} />
          ) : status === OrderStatus.PREPARING ? (
            <UtensilsCrossed className={cn("h-6 w-6", statusColor.text)} />
          ) : (
            <Clock className={cn("h-6 w-6", statusColor.text)} />
          )}
          <span className={cn("text-lg font-bold", statusColor.text)}>
            {ORDER_STATUS_LABELS[status]}
          </span>
        </div>
        {status === OrderStatus.READY && (
          <p className="text-sm text-foreground/70">
            Your order is ready! Please pick it up at the counter.
          </p>
        )}
        {status === OrderStatus.PREPARING && (
          <p className="text-sm text-foreground/70">
            The kitchen is preparing your meal with care.
          </p>
        )}
        {status === OrderStatus.PENDING && (
          <p className="text-sm text-foreground/70">
            Waiting for the kitchen to confirm your order...
          </p>
        )}
        {status === OrderStatus.ACCEPTED && (
          <p className="text-sm text-foreground/70">
            Your order has been accepted and will be prepared shortly.
          </p>
        )}
      </div>

      {/* Order Status Stepper */}
      <div className="rounded-2xl bg-surface border border-border p-5 mb-6 animate-fade-in stagger-1">
        <h2 className="text-sm font-semibold text-foreground mb-4">
          Order Progress
        </h2>
        <OrderStatusStepper currentStatus={status} />
      </div>

      {/* Order Details */}
      <div className="rounded-2xl bg-surface border border-border p-5 mb-6 animate-fade-in stagger-2">
        <h2 className="text-sm font-semibold text-foreground mb-3">
          Order Details
        </h2>
        <div className="space-y-2.5">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center h-5 w-5 rounded-md bg-primary-50 text-primary text-xs font-bold">
                  {item.quantity}
                </span>
                <span className="text-foreground">{item.name}</span>
              </div>
              <span className="font-medium text-foreground">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-border-light mt-3 pt-3">
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-muted">Table</span>
            <span className="font-medium text-foreground">
              #{order.tableNumber}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-base font-bold text-foreground">Total</span>
            <span className="text-lg font-bold text-primary">
              {formatPrice(order.totalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Back to Menu */}
      <div className="animate-fade-in stagger-3">
        <Link href={`/menu/${DEFAULT_RESTAURANT_ID}`}>
          <Button fullWidth variant="secondary" size="lg" icon={UtensilsCrossed}>
            Order More
          </Button>
        </Link>
      </div>
    </div>
  );
}
