"use client";

import Link from "next/link";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export default function Header() {
  const totalItems = useCartStore((s) => s.getTotalItems());

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto max-w-5xl flex items-center justify-between px-4 h-16">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
        >
          <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary text-white shadow-sm group-hover:shadow-glow transition-shadow duration-300">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Menu<span className="text-primary">o</span>
          </span>
        </Link>

        {/* Cart */}
        <Link
          href="/cart"
          className={cn(
            "relative flex items-center justify-center h-10 w-10 rounded-xl",
            "text-muted hover:text-foreground hover:bg-surface-hover",
            "transition-all duration-200",
            "active:scale-95"
          )}
          aria-label={`Cart with ${totalItems} items`}
        >
          <ShoppingBag className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge
              variant="primary"
              size="sm"
              className="absolute -top-1 -right-1 animate-scale-in"
            >
              {totalItems > 99 ? "99+" : totalItems}
            </Badge>
          )}
        </Link>
      </div>
    </header>
  );
}
