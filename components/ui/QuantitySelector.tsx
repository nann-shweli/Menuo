"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY, MIN_QUANTITY } from "@/lib/constants";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  size?: "sm" | "md";
  className?: string;
}

const sizeConfig = {
  sm: {
    container: "gap-1",
    button: "h-7 w-7",
    icon: "h-3 w-3",
    text: "text-sm w-6",
  },
  md: {
    container: "gap-2",
    button: "h-9 w-9",
    icon: "h-4 w-4",
    text: "text-base w-8",
  },
};

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const config = sizeConfig[size];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl bg-surface border border-border",
        config.container,
        className
      )}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= MIN_QUANTITY}
        className={cn(
          "flex items-center justify-center rounded-l-xl text-muted transition-colors",
          "hover:bg-surface-hover hover:text-foreground active:bg-border-light",
          "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent",
          config.button
        )}
        aria-label="Decrease quantity"
      >
        <Minus className={config.icon} />
      </button>

      <span
        className={cn(
          "text-center font-semibold text-foreground select-none",
          config.text
        )}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={quantity >= MAX_QUANTITY}
        className={cn(
          "flex items-center justify-center rounded-r-xl text-primary transition-colors",
          "hover:bg-primary-50 active:bg-primary-100",
          "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent",
          config.button
        )}
        aria-label="Increase quantity"
      >
        <Plus className={config.icon} />
      </button>
    </div>
  );
}
