"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";
import { AddToCartButton } from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
  creatorId?: string;
}

export function ProductCard({ product, creatorId }: ProductCardProps) {
  const discount = product.compare_at_price
    ? Math.round(
        ((product.compare_at_price - product.price) /
          product.compare_at_price) *
          100
      )
    : 0;

  return (
    <div className="card group">
      <Link href={`/shop/${product.id}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              No image
            </div>
          )}
          {discount > 0 && (
            <span className="absolute left-2 top-2 rounded-lg bg-primary-500 px-2 py-1 text-xs font-bold text-white">
              -{discount}%
            </span>
          )}
          {product.inventory_count <= 3 && product.inventory_count > 0 && (
            <span className="absolute right-2 top-2 rounded-lg bg-orange-500 px-2 py-1 text-xs font-bold text-white">
              Few left
            </span>
          )}
        </div>
      </Link>
      <div className="p-3">
        <Link href={`/shop/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-gray-900">
            {product.title}
          </h3>
        </Link>
        {product.vendor && (
          <p className="mt-0.5 text-xs text-gray-500">
            {product.vendor.store_name}
          </p>
        )}
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-base font-bold text-primary-500">
            {formatPrice(product.price)}
          </span>
          {product.compare_at_price && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.compare_at_price)}
            </span>
          )}
        </div>
        <div className="mt-2 opacity-0 transition-opacity group-hover:opacity-100">
          <AddToCartButton
            productId={product.id}
            creatorId={creatorId}
            compact
          />
        </div>
      </div>
    </div>
  );
}
