"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { EarningsCard } from "@/components/creator/EarningsCard";
import { Commission } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";
import { formatRelativeTime } from "@/lib/utils/formatDate";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { DollarSign } from "lucide-react";

export default function CreatorEarningsPage() {
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders?commissions=true")
      .then((r) => r.json())
      .then((data) => {
        setCommissions(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalEarnings = commissions.reduce((sum, c) => sum + c.amount, 0);
  const pendingEarnings = commissions
    .filter((c) => c.status === "pending")
    .reduce((sum, c) => sum + c.amount, 0);
  const paidEarnings = commissions
    .filter((c) => c.status === "paid")
    .reduce((sum, c) => sum + c.amount, 0);

  if (loading) return <LoadingSpinner size="lg" className="min-h-screen" />;

  return (
    <div>
      <Header title="Earnings" />
      <div className="space-y-6 px-4 py-4">
        <EarningsCard
          totalEarnings={totalEarnings}
          pendingEarnings={pendingEarnings}
          paidEarnings={paidEarnings}
          thisMonthEarnings={0}
        />

        <h2 className="font-heading text-base font-bold">
          Commission History
        </h2>

        {commissions.length === 0 ? (
          <EmptyState
            icon={DollarSign}
            title="No earnings yet"
            description="Tag products in your videos and earn commission on every sale!"
          />
        ) : (
          <div className="space-y-2">
            {commissions.map((commission) => (
              <div key={commission.id} className="card flex items-center justify-between p-3">
                <div>
                  <p className="text-sm font-medium">
                    Order #{commission.order_id.slice(0, 8)}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatRelativeTime(commission.created_at)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-green-600">
                    +{formatPrice(commission.amount)}
                  </p>
                  <p
                    className={`text-xs font-medium capitalize ${
                      commission.status === "paid"
                        ? "text-green-600"
                        : commission.status === "pending"
                          ? "text-yellow-600"
                          : "text-red-600"
                    }`}
                  >
                    {commission.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
