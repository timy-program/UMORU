"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, DollarSign, ShoppingCart, TrendingUp, Plus } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { AnalyticsCard } from "@/components/vendor/AnalyticsCard";
import { Button } from "@/components/ui/button";
import { Order } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";
import { formatRelativeTime } from "@/lib/utils/formatDate";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/utils/constants";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

export default function VendorDashboardPage() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSales: 0,
    totalProducts: 0,
    pendingOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/orders/vendor").then((r) => r.json()),
      fetch("/api/products?mine=true").then((r) => r.json()),
    ])
      .then(([ordersData, productsData]) => {
        const orders = ordersData.orders || [];
        setRecentOrders(orders.slice(0, 5));
        setStats({
          totalOrders: orders.length,
          totalSales: orders.reduce(
            (sum: number, o: Order) => sum + o.grand_total,
            0
          ),
          totalProducts: productsData.pagination?.total || 0,
          pendingOrders: orders.filter(
            (o: Order) => o.status === "paid"
          ).length,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner size="lg" className="min-h-screen" />;

  return (
    <div>
      <Header title="Vendor Dashboard" />
      <div className="space-y-6 px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          <AnalyticsCard
            title="Total Orders"
            value={String(stats.totalOrders)}
            icon={ShoppingCart}
          />
          <AnalyticsCard
            title="Total Sales"
            value={formatPrice(stats.totalSales)}
            icon={DollarSign}
          />
          <AnalyticsCard
            title="Products"
            value={String(stats.totalProducts)}
            icon={Package}
          />
          <AnalyticsCard
            title="Pending Orders"
            value={String(stats.pendingOrders)}
            icon={TrendingUp}
          />
        </div>

        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold">Recent Orders</h2>
          <Link
            href="/vendor/orders"
            className="text-sm text-primary-500 hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="space-y-2">
          {recentOrders.map((order) => (
            <div key={order.id} className="card flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-medium">{order.order_number}</p>
                <p className="text-xs text-gray-500">
                  {formatRelativeTime(order.created_at)}
                </p>
              </div>
              <span
                className={`rounded-lg px-2 py-1 text-xs font-medium ${
                  ORDER_STATUS_COLORS[order.status] || "bg-gray-100"
                }`}
              >
                {ORDER_STATUS_LABELS[order.status]}
              </span>
            </div>
          ))}
        </div>

        <Link href="/vendor/products">
          <Button className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Add New Product
          </Button>
        </Link>
      </div>
    </div>
  );
}
