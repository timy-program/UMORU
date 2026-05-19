"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
}

export function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const product = item.product;
  if (!product) return null;

  return (
    <div className="flex gap-3 rounded-2xl border border-gray-100 bg-white p-3">
      <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover"
            sizes="80px"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="line-clamp-1 text-sm font-medium text-gray-900">
            {product.title}
          </h3>
          <p className="mt-0.5 text-sm font-bold text-primary-500">
            {formatPrice(product.price)}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="rounded-lg border border-gray-200 p-1.5 transition-colors hover:bg-gray-50"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-6 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="rounded-lg border border-gray-200 p-1.5 transition-colors hover:bg-gray-50"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
