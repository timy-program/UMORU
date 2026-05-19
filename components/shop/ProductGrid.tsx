"use client";

import { Product } from "@/types/database.types";
import { ProductCard } from "./ProductCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { ShoppingBag } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  creatorId?: string;
}

export function ProductGrid({
  products,
  isLoading,
  creatorId,
}: ProductGridProps) {
  if (isLoading) {
    return <LoadingSpinner size="lg" className="py-20" />;
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="No products found"
        description="Try adjusting your filters or check back later for new arrivals."
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          creatorId={creatorId}
        />
      ))}
    </div>
  );
}
