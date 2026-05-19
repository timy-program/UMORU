"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Product } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";

interface TagProductModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (product: Product) => void;
}

export function TagProductModal({
  open,
  onClose,
  onSelect,
}: TagProductModalProps) {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    setSearch(query);
    if (query.length < 2) {
      setProducts([]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/products?search=${encodeURIComponent(query)}&limit=10`);
      const data = await res.json();
      setProducts(data.data || []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tag a Product</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="max-h-[300px] overflow-y-auto space-y-2">
          {loading && (
            <p className="py-4 text-center text-sm text-gray-500">
              Searching...
            </p>
          )}
          {!loading && products.length === 0 && search.length >= 2 && (
            <p className="py-4 text-center text-sm text-gray-500">
              No products found
            </p>
          )}
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => {
                onSelect(product);
                onClose();
              }}
              className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-gray-50"
            >
              {product.images[0] && (
                <img
                  src={product.images[0]}
                  alt=""
                  className="h-12 w-12 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium line-clamp-1">
                  {product.title}
                </p>
                <p className="text-xs font-bold text-primary-500">
                  {formatPrice(product.price)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
