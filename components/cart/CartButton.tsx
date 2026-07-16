"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, cn } from "@/lib/utils";

interface CartButtonProps {
  className?: string;
}

export default function CartButton({ className }: CartButtonProps) {
  const totalItems = useCartStore((s) => s.getTotalItems());
  const totalPrice = useCartStore((s) => s.getTotalPrice());

  if (totalItems === 0) return null;

  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md",
        "animate-fade-in-up",
        className
      )}
    >
      <Link
        href="/cart"
        className={cn(
          "flex items-center justify-between w-full px-5 py-3.5 rounded-2xl",
          "bg-primary text-white shadow-xl shadow-primary/30",
          "hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/40",
          "active:scale-[0.98]",
          "transition-all duration-300"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-2 -right-2 flex items-center justify-center h-4 w-4 rounded-full bg-white text-primary text-[10px] font-bold">
              {totalItems}
            </span>
          </div>
          <span className="font-semibold text-sm">View Cart</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-base">{formatPrice(totalPrice)}</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      </Link>
    </div>
  );
}
