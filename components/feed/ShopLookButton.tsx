"use client";

import { ShoppingBag } from "lucide-react";
import { TaggedProduct } from "@/types/database.types";

interface ShopLookButtonProps {
  products: TaggedProduct[];
  onShopLook: () => void;
}

export function ShopLookButton({ products, onShopLook }: ShopLookButtonProps) {
  if (products.length === 0) return null;

  return (
    <button
      onClick={onShopLook}
      className="flex items-center gap-2 rounded-full bg-primary-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:bg-primary-600 active:scale-95"
    >
      <ShoppingBag className="h-4 w-4" />
      <span>Shop Look ({products.length})</span>
    </button>
  );
}
