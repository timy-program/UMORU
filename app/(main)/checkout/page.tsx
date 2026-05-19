"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, CreditCard, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useCart } from "@/lib/hooks/useCart";
import { useToast } from "@/components/ui/toast";
import { formatPrice } from "@/lib/utils/formatPrice";
import { DELIVERY_FEE, NIGERIAN_STATES } from "@/lib/utils/constants";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, clearCart } = useCart();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    phone: "",
  });

  const grandTotal = totalAmount + DELIVERY_FEE;

  const handleCheckout = async () => {
    if (!address.street || !address.city || !address.state || !address.phone) {
      addToast({ title: "Please fill in all address fields", variant: "error" });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            product_id: item.product_id,
            quantity: item.quantity,
            creator_id: item.creator_id,
          })),
          shipping_address: address,
        }),
      });

      const data = await res.json();

      if (data.payment_url) {
        await clearCart();
        window.location.href = data.payment_url;
      } else {
        addToast({
          title: data.error || "Failed to create order",
          variant: "error",
        });
      }
    } catch {
      addToast({ title: "Something went wrong", variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <p className="text-gray-500">Your cart is empty</p>
        <Button onClick={() => router.push("/shop")} className="mt-4">
          Go Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-32">
      <div className="sticky top-0 z-30 flex items-center gap-3 bg-white/90 px-4 py-3 backdrop-blur-lg">
        <button
          onClick={() => router.back()}
          className="rounded-full p-2 hover:bg-gray-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-heading text-lg font-bold">Checkout</h1>
      </div>

      <div className="space-y-6 px-4 py-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="h-5 w-5 text-primary-500" />
            <h2 className="font-heading text-base font-bold">
              Delivery Address
            </h2>
          </div>
          <div className="space-y-3">
            <Input
              placeholder="Street address"
              value={address.street}
              onChange={(e) =>
                setAddress({ ...address, street: e.target.value })
              }
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                placeholder="City"
                value={address.city}
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
              />
              <Select
                value={address.state}
                onChange={(e) =>
                  setAddress({ ...address, state: e.target.value })
                }
              >
                <option value="">State</option>
                {NIGERIAN_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </Select>
            </div>
            <Input
              placeholder="Phone number"
              type="tel"
              value={address.phone}
              onChange={(e) =>
                setAddress({ ...address, phone: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <CreditCard className="h-5 w-5 text-primary-500" />
            <h2 className="font-heading text-base font-bold">Order Summary</h2>
          </div>
          <div className="card p-4 space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.product?.title} x{item.quantity}
                </span>
                <span className="font-medium">
                  {formatPrice((item.product?.price || 0) * item.quantity)}
                </span>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-2 mt-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Delivery</span>
                <span>{formatPrice(DELIVERY_FEE)}</span>
              </div>
              <div className="flex justify-between text-base font-bold mt-2 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span className="text-primary-500">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Shield className="h-4 w-4" />
          <span>Secured by Paystack. Your payment info is safe.</span>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 border-t border-gray-100 bg-white px-4 py-4">
        <div className="mx-auto max-w-lg">
          <Button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full"
            size="lg"
          >
            {loading
              ? "Processing..."
              : `Pay ${formatPrice(grandTotal)}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
