"use client";

import Link from "next/link";
import { Bell, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/hooks/useCart";

interface HeaderProps {
  title?: string;
  showCart?: boolean;
  showNotifications?: boolean;
}

export function Header({
  title = "FUSHION",
  showCart = true,
  showNotifications = true,
}: HeaderProps) {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
        <Link href="/feed" className="font-heading text-xl font-bold text-secondary-500">
          {title}
        </Link>
        <div className="flex items-center gap-3">
          {showNotifications && (
            <button className="relative p-2 text-gray-600 transition-colors hover:text-gray-900">
              <Bell className="h-5 w-5" />
            </button>
          )}
          {showCart && (
            <Link
              href="/cart"
              className="relative p-2 text-gray-600 transition-colors hover:text-gray-900"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-white">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
