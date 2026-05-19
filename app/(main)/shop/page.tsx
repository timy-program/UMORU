"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ProductFilters } from "@/components/shop/ProductFilters";
import { useProducts } from "@/lib/hooks/useProducts";
import { Input } from "@/components/ui/input";

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { products, pagination, isLoading } = useProducts({
    page,
    limit: 20,
    category: category !== "All" ? category.toLowerCase() : undefined,
    search: search || undefined,
  });

  return (
    <div>
      <Header title="Marketplace" />
      <div className="space-y-4 px-4 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>

        <ProductFilters
          selectedCategory={category}
          onCategoryChange={(cat) => {
            setCategory(cat);
            setPage(1);
          }}
        />

        <ProductGrid products={products} isLoading={isLoading} />

        {pagination && pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2 py-4">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`h-8 w-8 rounded-lg text-sm font-medium transition-all ${
                    page === p
                      ? "bg-primary-500 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {p}
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
