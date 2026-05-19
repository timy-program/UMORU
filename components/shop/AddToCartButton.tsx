"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/hooks/useCart";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

interface AddToCartButtonProps {
  productId: string;
  creatorId?: string;
  compact?: boolean;
  className?: string;
}

export function AddToCartButton({
  productId,
  creatorId,
  compact = false,
  className,
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAdd = async () => {
    setLoading(true);
    const { error } = await addToCart(productId, 1, creatorId);
    setLoading(false);

    if (error) {
      addToast({ title: "Failed to add to cart", variant: "error" });
      return;
    }

    setAdded(true);
    addToast({ title: "Added to cart!", variant: "success" });
    setTimeout(() => setAdded(false), 2000);
  };

  if (compact) {
    return (
      <button
        onClick={handleAdd}
        disabled={loading || added}
        className={cn(
          "flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary-500 px-3 py-2 text-xs font-medium text-white transition-all duration-200 hover:bg-primary-600 active:scale-95 disabled:opacity-70",
          added && "animate-cart-bounce bg-green-500",
          className
        )}
      >
        {added ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <ShoppingCart className="h-3.5 w-3.5" />
        )}
        {added ? "Added!" : "Add to Cart"}
      </button>
    );
  }

  return (
    <Button
      onClick={handleAdd}
      disabled={loading || added}
      className={cn(
        "gap-2",
        added && "animate-cart-bounce bg-green-500 hover:bg-green-600",
        className
      )}
    >
      {added ? (
        <Check className="h-4 w-4" />
      ) : (
        <ShoppingCart className="h-4 w-4" />
      )}
      {added ? "Added to Cart!" : "Add to Cart"}
    </Button>
  );
}
