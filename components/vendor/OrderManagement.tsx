"use client";

import { Order } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";
import { formatRelativeTime } from "@/lib/utils/formatDate";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils/constants";
import { Button } from "@/components/ui/button";
import { Package, Truck, X } from "lucide-react";

interface OrderManagementProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: string) => void;
}

export function OrderManagement({
  orders,
  onUpdateStatus,
}: OrderManagementProps) {
  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <div key={order.id} className="card p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-bold text-gray-900">
                {order.order_number}
              </p>
              <p className="text-xs text-gray-500">
                {formatRelativeTime(order.created_at)}
              </p>
            </div>
            <span
              className={`rounded-lg px-2 py-1 text-xs font-medium ${
                ORDER_STATUS_COLORS[order.status] || "bg-gray-100 text-gray-700"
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
                className="h-12 w-12 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <p className="text-sm font-medium">
                {order.product?.title || "Product"}
              </p>
              <p className="text-xs text-gray-500">
                Qty: {order.quantity} &middot;{" "}
                {formatPrice(order.grand_total)}
              </p>
            </div>
          </div>

          {order.status === "paid" && (
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                onClick={() => onUpdateStatus(order.id, "processing")}
                className="flex-1 gap-1"
              >
                <Package className="h-3.5 w-3.5" />
                Confirm
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onUpdateStatus(order.id, "cancelled")}
                className="gap-1"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </Button>
            </div>
          )}

          {order.status === "processing" && (
            <div className="mt-3">
              <Button
                size="sm"
                onClick={() => onUpdateStatus(order.id, "shipped")}
                className="w-full gap-1"
              >
                <Truck className="h-3.5 w-3.5" />
                Mark as Shipped
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
