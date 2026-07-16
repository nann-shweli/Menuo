"use client";

import { useState, useEffect, useCallback } from "react";
import { cn, formatPrice } from "@/lib/utils";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import type { FoodItem } from "@/types";
import { useCartStore } from "@/store/cart-store";
import Button from "@/components/ui/Button";
import { MAX_QUANTITY } from "@/lib/constants";

interface FoodDetailModalProps {
  food: FoodItem | null;
  onClose: () => void;
}

export default function FoodDetailModal({
  food,
  onClose,
}: FoodDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const addItem = useCartStore((s) => s.addItem);

  // Reset state when food changes
  useEffect(() => {
    if (food) {
      setQuantity(1);
      setNote("");
    }
  }, [food]);

  // Lock scroll when open
  useEffect(() => {
    if (food) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [food]);

  // Close on Escape
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const handleAddToCart = () => {
    if (!food || !food.available) return;
    addItem(food, quantity, note);
    onClose();
  };

  if (!food) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          "relative w-full sm:max-w-lg bg-surface rounded-t-3xl sm:rounded-2xl overflow-hidden",
          "max-h-[90dvh] flex flex-col",
          "animate-fade-in-up"
        )}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex items-center justify-center h-8 w-8 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-border-light shrink-0">
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover"
          />
          {!food.available && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-foreground">
                Currently Unavailable
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          <h2 className="text-xl font-bold text-foreground">{food.name}</h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            {food.description}
          </p>
          <p className="mt-3 text-2xl font-bold text-primary">
            {formatPrice(food.price)}
          </p>

          {food.available && (
            <>
              {/* Quantity */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Quantity
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="flex items-center justify-center h-9 w-9 rounded-xl border border-border text-muted hover:bg-surface-hover hover:text-foreground disabled:opacity-30 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-base font-semibold text-foreground">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))
                    }
                    disabled={quantity >= MAX_QUANTITY}
                    className="flex items-center justify-center h-9 w-9 rounded-xl border border-primary/30 text-primary hover:bg-primary-50 disabled:opacity-30 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Note */}
              <div className="mt-4">
                <label
                  htmlFor="food-note"
                  className="text-sm font-medium text-foreground"
                >
                  Special instructions
                </label>
                <textarea
                  id="food-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. No onions, extra cheese..."
                  rows={2}
                  className={cn(
                    "mt-1.5 w-full resize-none rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground",
                    "placeholder:text-muted-light",
                    "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
                    "transition-all duration-200"
                  )}
                />
              </div>
            </>
          )}
        </div>

        {/* Add to Cart Button */}
        {food.available && (
          <div className="shrink-0 border-t border-border-light p-4">
            <Button
              fullWidth
              size="lg"
              icon={ShoppingBag}
              onClick={handleAddToCart}
            >
              Add to Cart — {formatPrice(food.price * quantity)}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
