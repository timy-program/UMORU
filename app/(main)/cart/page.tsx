"use client";

import { Header } from "@/components/layout/Header";
import { CartDrawer } from "@/components/cart/CartDrawer";

export default function CartPage() {
  return (
    <div>
      <Header title="My Cart" showCart={false} />
      <div className="px-4 py-4">
        <CartDrawer />
      </div>
    </div>
  );
}
