"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

interface CategoryTabsProps {
  categories: Category[];
  activeCategoryId: string | null;
  onSelect: (categoryId: string | null) => void;
  className?: string;
}

export default function CategoryTabs({
  categories,
  activeCategoryId,
  onSelect,
  className,
}: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active tab into view
  useEffect(() => {
    if (activeTabRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const tab = activeTabRef.current;
      const scrollLeft =
        tab.offsetLeft - container.offsetWidth / 2 + tab.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [activeCategoryId]);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto hide-scrollbar py-1 px-0.5"
      >
        {/* "All" Tab */}
        <button
          ref={activeCategoryId === null ? activeTabRef : null}
          type="button"
          onClick={() => onSelect(null)}
          className={cn(
            "shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium",
            "transition-all duration-200 ease-out",
            activeCategoryId === null
              ? "bg-primary text-white shadow-sm shadow-primary/30"
              : "bg-surface border border-border text-muted hover:text-foreground hover:border-muted-light"
          )}
        >
          🍽️ All
        </button>

        {/* Category Tabs */}
        {categories.map((category) => {
          const isActive = activeCategoryId === category.id;
          return (
            <button
              key={category.id}
              ref={isActive ? activeTabRef : null}
              type="button"
              onClick={() => onSelect(category.id)}
              className={cn(
                "shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium",
                "transition-all duration-200 ease-out",
                isActive
                  ? "bg-primary text-white shadow-sm shadow-primary/30"
                  : "bg-surface border border-border text-muted hover:text-foreground hover:border-muted-light"
              )}
            >
              {category.icon && <span>{category.icon}</span>}
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
