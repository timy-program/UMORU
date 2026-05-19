"use client";

import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Order } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";
import { formatRelativeTime } from "@/lib/utils/formatDate";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils/constants";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <Header title="My Orders" />
      <div className="px-4 py-4">
        {loading ? (
          <LoadingSpinner size="lg" className="py-20" />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No orders yet"
            description="Start shopping to see your orders here"
          />
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-bold">{order.order_number}</p>
                    <p className="text-xs text-gray-500">
                      {formatRelativeTime(order.created_at)}
                    </p>
                  </div>
                  <span
                    className={`rounded-lg px-2 py-1 text-xs font-medium ${
                      ORDER_STATUS_COLORS[order.status] ||
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {ORDER_STATUS_LABELS[order.status] || order.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {order.product?.images[0] && (
                    <img
                      src={order.product.images[0]}
                      alt=""
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium">
                      {order.product?.title || "Product"}
                    </p>
                    <p className="text-xs text-gray-500">
                      Qty: {order.quantity}
                    </p>
                    <p className="text-sm font-bold text-primary-500">
                      {formatPrice(order.grand_total)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
