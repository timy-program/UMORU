"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Video, Eye, Plus } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { AnalyticsCard } from "@/components/vendor/AnalyticsCard";
import { EarningsCard } from "@/components/creator/EarningsCard";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

export default function CreatorDashboardPage() {
  const [stats, setStats] = useState({
    totalVideos: 0,
    totalViews: 0,
    totalEarnings: 0,
    pendingEarnings: 0,
    paidEarnings: 0,
    thisMonthEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/videos?mine=true").then((r) => r.json()),
      fetch("/api/orders?commissions=true").then((r) => r.json()),
    ])
      .then(([videosData, commissionsData]) => {
        const videos = videosData.data || [];
        const commissions = commissionsData.data || [];

        setStats({
          totalVideos: videos.length,
          totalViews: videos.reduce(
            (sum: number, v: { view_count: number }) => sum + v.view_count,
            0
          ),
          totalEarnings: commissions.reduce(
            (sum: number, c: { amount: number }) => sum + c.amount,
            0
          ),
          pendingEarnings: commissions
            .filter((c: { status: string }) => c.status === "pending")
            .reduce(
              (sum: number, c: { amount: number }) => sum + c.amount,
              0
            ),
          paidEarnings: commissions
            .filter((c: { status: string }) => c.status === "paid")
            .reduce(
              (sum: number, c: { amount: number }) => sum + c.amount,
              0
            ),
          thisMonthEarnings: 0,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner size="lg" className="min-h-screen" />;

  return (
    <div>
      <Header title="Creator Dashboard" />
      <div className="space-y-6 px-4 py-4">
        <EarningsCard
          totalEarnings={stats.totalEarnings}
          pendingEarnings={stats.pendingEarnings}
          paidEarnings={stats.paidEarnings}
          thisMonthEarnings={stats.thisMonthEarnings}
        />

        <div className="grid grid-cols-2 gap-3">
          <AnalyticsCard
            title="Total Videos"
            value={String(stats.totalVideos)}
            icon={Video}
          />
          <AnalyticsCard
            title="Total Views"
            value={
              stats.totalViews >= 1000
                ? `${(stats.totalViews / 1000).toFixed(1)}k`
                : String(stats.totalViews)
            }
            icon={Eye}
          />
        </div>

        <Link href="/creator/videos">
          <Button className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Upload New Video
          </Button>
        </Link>
      </div>
    </div>
  );
}
