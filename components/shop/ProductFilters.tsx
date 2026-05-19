"use client";

import { cn } from "@/lib/utils/cn";
import { CATEGORIES } from "@/lib/utils/constants";

interface ProductFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function ProductFilters({
  selectedCategory,
  onCategoryChange,
}: ProductFiltersProps) {
  return (
    <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-2">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
            selectedCategory === category
              ? "bg-secondary-500 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
