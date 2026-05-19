"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { OrderManagement } from "@/components/vendor/OrderManagement";
import { Order } from "@/types/database.types";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Package } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export default function VendorOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchOrders = () => {
    fetch("/api/orders/vendor")
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.orders || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (orderId: string, status: string) => {
    const res = await fetch(`/api/orders`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_id: orderId, status }),
    });

    if (res.ok) {
      addToast({ title: "Order updated", variant: "success" });
      fetchOrders();
    } else {
      addToast({ title: "Failed to update order", variant: "error" });
    }
  };

  return (
    <div>
      <Header title="Vendor Orders" />
      <div className="px-4 py-4">
        {loading ? (
          <LoadingSpinner size="lg" className="py-20" />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No orders yet"
            description="Orders will appear here when customers purchase your products"
          />
        ) : (
          <OrderManagement
            orders={orders}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
      </div>
    </div>
  );
}
