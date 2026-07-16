"use client";

import { useState, useMemo, use } from "react";
import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import {
  mockCategories,
  mockFoodItems,
  getCategoryById,
} from "@/lib/mock-data";
import SearchBar from "@/components/ui/SearchBar";
import FoodCard from "@/components/food/FoodCard";
import FoodDetailModal from "@/components/food/FoodDetailModal";
import CartButton from "@/components/cart/CartButton";
import EmptyState from "@/components/ui/EmptyState";
import type { FoodItem } from "@/types";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ restaurantId: string; categoryId: string }>;
}) {
  const { restaurantId, categoryId } = use(params);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const category = getCategoryById(categoryId);

  const filteredFoods = useMemo(() => {
    let foods = mockFoodItems.filter((f) => f.categoryId === categoryId);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      foods = foods.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q)
      );
    }
    return foods;
  }, [categoryId, searchQuery]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 pb-28">
      {/* Back + Title */}
      <div className="flex items-center gap-3 mb-6 animate-fade-in">
        <Link
          href={`/menu/${restaurantId}`}
          className="flex items-center justify-center h-9 w-9 rounded-xl border border-border text-muted hover:text-foreground hover:bg-surface-hover transition-colors"
          aria-label="Back to menu"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            {category?.icon && <span>{category.icon}</span>}
            {category?.name ?? "Category"}
          </h1>
          <p className="text-xs text-muted">
            {filteredFoods.length} {filteredFoods.length === 1 ? "item" : "items"} available
          </p>
        </div>
      </div>

      {/* Search */}
      <SearchBar
        onSearch={setSearchQuery}
        placeholder={`Search in ${category?.name ?? "category"}...`}
        className="mb-6 animate-fade-in stagger-1"
      />

      {/* Food Grid */}
      {filteredFoods.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No dishes found"
          description={
            searchQuery
              ? `No results for "${searchQuery}".`
              : "No dishes available in this category."
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredFoods.map((food, idx) => (
            <FoodCard
              key={food.id}
              food={food}
              onViewDetail={setSelectedFood}
              className={`animate-fade-in-up stagger-${Math.min(idx + 1, 6)}`}
            />
          ))}
        </div>
      )}

      {/* Food Detail Modal */}
      <FoodDetailModal
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
      />

      {/* Floating Cart Button */}
      <CartButton />
    </div>
  );
}
