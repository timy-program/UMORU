"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useVideoFeed } from "@/lib/hooks/useVideos";
import { VideoFeed } from "@/components/feed/VideoFeed";
import { Video } from "@/types/database.types";
import { cn } from "@/lib/utils/cn";

export default function FeedPage() {
  const [tab, setTab] = useState<"foryou" | "following">("foryou");
  const { videos, isLoading } = useVideoFeed();
  const router = useRouter();

  const handleShopLook = (video: Video) => {
    if (video.tagged_products.length > 0) {
      router.push(`/shop/${video.tagged_products[0].product_id}`);
    }
  };

  const handleLike = async (videoId: string) => {
    await fetch(`/api/videos/${videoId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like" }),
    });
  };

  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-0 z-30 flex items-center justify-center gap-6 pt-3">
        <button
          onClick={() => setTab("foryou")}
          className={cn(
            "text-sm font-bold transition-all",
            tab === "foryou" ? "text-white" : "text-white/60"
          )}
        >
          For You
        </button>
        <button
          onClick={() => setTab("following")}
          className={cn(
            "text-sm font-bold transition-all",
            tab === "following" ? "text-white" : "text-white/60"
          )}
        >
          Following
        </button>
      </div>

      <VideoFeed
        videos={videos}
        isLoading={isLoading}
        onShopLook={handleShopLook}
        onLike={handleLike}
      />
    </div>
  );
}
