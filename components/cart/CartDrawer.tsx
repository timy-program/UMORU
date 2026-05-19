"use client";

import Link from "next/link";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/hooks/useCart";
import { CartItemCard } from "./CartItem";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatPrice } from "@/lib/utils/formatPrice";
import { DELIVERY_FEE } from "@/lib/utils/constants";

export function CartDrawer() {
  const { items, loading, updateQuantity, removeFromCart, totalAmount } =
    useCart();

  if (loading) return null;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingCart}
        title="Your cart is empty"
        description="Discover amazing products and add them to your cart"
        actionLabel="Start Shopping"
        onAction={() => (window.location.href = "/shop")}
      />
    );
  }

  const grandTotal = totalAmount + DELIVERY_FEE;

  return (
    <div className="flex flex-col">
      <div className="flex-1 space-y-3">
        {items.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      <div className="mt-6 space-y-3 border-t border-gray-100 pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-medium">{formatPrice(totalAmount)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Delivery</span>
          <span className="font-medium">{formatPrice(DELIVERY_FEE)}</span>
        </div>
        <div className="flex justify-between border-t border-gray-100 pt-3 text-base">
          <span className="font-bold">Total</span>
          <span className="font-bold text-primary-500">
            {formatPrice(grandTotal)}
          </span>
        </div>

        <Link href="/checkout" className="block">
          <Button className="w-full gap-2" size="lg">
            Checkout
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
