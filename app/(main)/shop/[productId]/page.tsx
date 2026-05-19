"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Star, Minus, Plus, Share2 } from "lucide-react";
import { useProduct } from "@/lib/hooks/useProducts";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { formatPrice } from "@/lib/utils/formatPrice";
import { cn } from "@/lib/utils/cn";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.productId as string;
  const { product, isLoading } = useProduct(productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (isLoading) return <LoadingSpinner size="lg" className="min-h-screen" />;
  if (!product) return <div className="p-4">Product not found</div>;

  const discount = product.compare_at_price
    ? Math.round(
        ((product.compare_at_price - product.price) /
          product.compare_at_price) *
          100
      )
    : 0;

  return (
    <div className="pb-24">
      <div className="sticky top-0 z-30 flex items-center justify-between bg-white/90 px-4 py-3 backdrop-blur-lg">
        <button
          onClick={() => router.back()}
          className="rounded-full p-2 hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button className="rounded-full p-2 hover:bg-gray-100">
          <Share2 className="h-5 w-5" />
        </button>
      </div>

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100">
        {product.images[selectedImage] && (
          <Image
            src={product.images[selectedImage]}
            alt={product.title}
            fill
            className="object-cover"
            priority
          />
        )}
        {discount > 0 && (
          <span className="absolute left-4 top-4 rounded-xl bg-primary-500 px-3 py-1.5 text-sm font-bold text-white">
            -{discount}% OFF
          </span>
        )}
      </div>

      {product.images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-4 py-3">
          {product.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(i)}
              className={cn(
                "relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2",
                selectedImage === i
                  ? "border-primary-500"
                  : "border-transparent"
              )}
            >
              <Image src={img} alt="" fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}

      <div className="space-y-4 px-4 py-4">
        <div>
          <h1 className="font-heading text-xl font-bold text-gray-900">
            {product.title}
          </h1>
          {product.vendor && (
            <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              {product.vendor.store_name}
              {product.vendor.rating > 0 && (
                <span className="flex items-center gap-0.5">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  {product.vendor.rating}
                </span>
              )}
            </p>
          )}
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-bold text-primary-500">
            {formatPrice(product.price)}
          </span>
          {product.compare_at_price && (
            <span className="text-base text-gray-400 line-through">
              {formatPrice(product.compare_at_price)}
            </span>
          )}
        </div>

        {product.description && (
          <p className="text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>
        )}

        {product.sizes.length > 0 && (
          <div>
            <p className="mb-2 text-sm font-medium">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "rounded-xl border-2 px-4 py-2 text-sm font-medium transition-all",
                    selectedSize === size
                      ? "border-primary-500 bg-primary-50 text-primary-600"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {product.colors.length > 0 && (
          <div>
            <p className="mb-2 text-sm font-medium">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "rounded-xl border-2 px-4 py-2 text-sm font-medium transition-all",
                    selectedColor === color
                      ? "border-primary-500 bg-primary-50 text-primary-600"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  )}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="mb-2 text-sm font-medium">Quantity</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="rounded-xl border border-gray-200 p-2"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="rounded-xl border border-gray-200 p-2"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="text-xs text-gray-500">
          {product.inventory_count > 0
            ? `${product.inventory_count} in stock`
            : "Out of stock"}
        </p>
      </div>

      <div className="fixed bottom-[72px] left-0 right-0 border-t border-gray-100 bg-white px-4 py-3">
        <div className="mx-auto max-w-lg">
          <AddToCartButton productId={productId} className="w-full" />
        </div>
      </div>
    </div>
  );
}
