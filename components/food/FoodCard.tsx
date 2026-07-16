"use client";

import { cn } from "@/lib/utils";
import { formatPrice, truncateText } from "@/lib/utils";
import { Plus } from "lucide-react";
import type { FoodItem } from "@/types";
import { useCartStore } from "@/store/cart-store";

interface FoodCardProps {
  food: FoodItem;
  onViewDetail?: (food: FoodItem) => void;
  className?: string;
}

export default function FoodCard({
  food,
  onViewDetail,
  className,
}: FoodCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!food.available) return;
    addItem(food, 1);
  };

  return (
    <div
      onClick={() => onViewDetail?.(food)}
      className={cn(
        "group relative flex flex-col bg-surface rounded-2xl border border-border overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5",
        "cursor-pointer",
        !food.available && "opacity-60",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-border-light">
        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {!food.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
              Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3.5">
        <h3 className="font-semibold text-foreground text-sm leading-tight">
          {food.name}
        </h3>
        <p className="mt-1 text-xs text-muted leading-relaxed flex-1">
          {truncateText(food.description, 70)}
        </p>

        {/* Price & Add Button */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-primary">
            {formatPrice(food.price)}
          </span>
          {food.available && (
            <button
              type="button"
              onClick={handleAddToCart}
              className={cn(
                "flex items-center justify-center h-8 w-8 rounded-xl",
                "bg-primary text-white shadow-sm",
                "hover:bg-primary-dark hover:shadow-md",
                "active:scale-90",
                "transition-all duration-200"
              )}
              aria-label={`Add ${food.name} to cart`}
            >
              <Plus className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
