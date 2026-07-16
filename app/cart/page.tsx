"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, cn } from "@/lib/utils";
import QuantitySelector from "@/components/ui/QuantitySelector";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { DEFAULT_RESTAURANT_ID } from "@/lib/constants";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const increaseQuantity = useCartStore((s) => s.increaseQuantity);
  const decreaseQuantity = useCartStore((s) => s.decreaseQuantity);
  const updateNote = useCartStore((s) => s.updateNote);
  const totalPrice = useCartStore((s) => s.getTotalPrice());
  const totalItems = useCartStore((s) => s.getTotalItems());

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Browse the menu and add some delicious items to get started."
          action={
            <Link href={`/menu/${DEFAULT_RESTAURANT_ID}`}>
              <Button variant="primary" icon={ArrowLeft}>
                Browse Menu
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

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
          <h1 className="text-xl font-bold text-foreground">Your Cart</h1>
          <p className="text-xs text-muted">
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {/* Cart Items */}
      <div className="space-y-3 mb-6">
        {items.map((item, idx) => (
          <div
            key={item.food.id}
            className={cn(
              "flex gap-3 p-3 rounded-2xl bg-surface border border-border",
              "transition-all duration-200 hover:border-border",
              `animate-fade-in stagger-${Math.min(idx + 1, 6)}`
            )}
          >
            {/* Image */}
            <div className="h-20 w-20 rounded-xl overflow-hidden bg-border-light shrink-0">
              <img
                src={item.food.image}
                alt={item.food.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground truncate">
                  {item.food.name}
                </h3>
                <button
                  type="button"
                  onClick={() => removeItem(item.food.id)}
                  className="shrink-0 p-1.5 rounded-lg text-muted hover:text-error hover:bg-red-500/10 transition-colors"
                  aria-label={`Remove ${item.food.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="text-sm font-bold text-primary mt-0.5">
                {formatPrice(item.food.price * item.quantity)}
              </p>

              {/* Note */}
              <input
                type="text"
                value={item.note}
                onChange={(e) => updateNote(item.food.id, e.target.value)}
                placeholder="Add a note..."
                className="mt-1.5 w-full h-7 px-2.5 rounded-lg bg-border-light/50 border-none text-xs text-foreground placeholder:text-muted-light focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
              />

              {/* Quantity */}
              <div className="mt-2">
                <QuantitySelector
                  quantity={item.quantity}
                  onIncrease={() => increaseQuantity(item.food.id)}
                  onDecrease={() => decreaseQuantity(item.food.id)}
                  size="sm"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="rounded-2xl bg-surface border border-border p-4 mb-4 animate-fade-in">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted">Subtotal</span>
          <span className="text-sm font-medium text-foreground">
            {formatPrice(totalPrice)}
          </span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted">Service fee</span>
          <span className="text-sm font-medium text-foreground">
            {formatPrice(0)}
          </span>
        </div>
        <div className="border-t border-border-light pt-3">
          <div className="flex items-center justify-between">
            <span className="text-base font-bold text-foreground">Total</span>
            <span className="text-lg font-bold text-primary">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <Link href="/checkout">
        <Button fullWidth size="lg" iconRight={ArrowRight}>
          Proceed to Checkout
        </Button>
      </Link>
    </div>
  );
}
