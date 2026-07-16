"use client";

import { useState, useMemo } from "react";
import { MapPin, Phone } from "lucide-react";
import { mockRestaurant, mockCategories, mockFoodItems, searchFoods } from "@/lib/mock-data";
import CategoryTabs from "@/components/menu/CategoryTabs";
import SearchBar from "@/components/ui/SearchBar";
import FoodCard from "@/components/food/FoodCard";
import FoodDetailModal from "@/components/food/FoodDetailModal";
import CartButton from "@/components/cart/CartButton";
import EmptyState from "@/components/ui/EmptyState";
import type { FoodItem } from "@/types";
import { Search } from "lucide-react";

export default function MenuPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const restaurant = mockRestaurant;
  const categories = mockCategories;

  // Filter food items
  const filteredFoods = useMemo(() => {
    let foods = mockFoodItems;

    // Filter by category
    if (activeCategoryId) {
      foods = foods.filter((food) => food.categoryId === activeCategoryId);
    }

    // Filter by search
    if (searchQuery.trim()) {
      foods = searchFoods(searchQuery).filter((food) =>
        activeCategoryId ? food.categoryId === activeCategoryId : true
      );
    }

    return foods;
  }, [activeCategoryId, searchQuery]);

  // Group by category for display
  const groupedFoods = useMemo(() => {
    if (activeCategoryId || searchQuery.trim()) {
      return [{ category: null, foods: filteredFoods }];
    }

    return categories.map((category) => ({
      category,
      foods: filteredFoods.filter((food) => food.categoryId === category.id),
    })).filter((group) => group.foods.length > 0);
  }, [filteredFoods, activeCategoryId, searchQuery, categories]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 pb-28">
      {/* Restaurant Header */}
      <div className="flex items-start gap-4 mb-6 animate-fade-in">
        <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-50 text-2xl shrink-0">
          🍽️
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-foreground truncate">
            {restaurant.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <MapPin className="h-3 w-3" />
              {restaurant.address}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <Phone className="h-3 w-3" />
              {restaurant.phone}
            </span>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <CategoryTabs
        categories={categories}
        activeCategoryId={activeCategoryId}
        onSelect={setActiveCategoryId}
        className="mb-4 animate-fade-in stagger-1"
      />

      {/* Search */}
      <SearchBar
        onSearch={setSearchQuery}
        placeholder="Search for dishes..."
        className="mb-6 animate-fade-in stagger-2"
      />

      {/* Food Grid */}
      {filteredFoods.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No dishes found"
          description={
            searchQuery
              ? `No results for "${searchQuery}". Try a different search.`
              : "No dishes available in this category."
          }
        />
      ) : (
        <div className="space-y-8">
          {groupedFoods.map((group, groupIdx) => (
            <section key={group.category?.id ?? "all"}>
              {group.category && (
                <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                  {group.category.icon && (
                    <span>{group.category.icon}</span>
                  )}
                  {group.category.name}
                </h2>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {group.foods.map((food, idx) => (
                  <FoodCard
                    key={food.id}
                    food={food}
                    onViewDetail={setSelectedFood}
                    className={`animate-fade-in-up stagger-${Math.min(idx + 1, 6)}`}
                  />
                ))}
              </div>
            </section>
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
