"use client";

import { useState, useRef } from "react";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { Video } from "@/types/database.types";
import { VideoPlayer } from "./VideoPlayer";
import { ShopLookButton } from "./ShopLookButton";
import { cn } from "@/lib/utils/cn";

interface VideoCardProps {
  video: Video;
  isActive: boolean;
  onShopLook: (video: Video) => void;
  onLike: (videoId: string) => void;
}

export function VideoCard({
  video,
  isActive,
  onShopLook,
  onLike,
}: VideoCardProps) {
  const [isLiked, setIsLiked] = useState(video.is_liked_by_user || false);
  const [likeCount, setLikeCount] = useState(video.like_count);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
    onLike(video.id);
  };

  const formatCount = (count: number) => {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return String(count);
  };

  return (
    <div
      ref={cardRef}
      className="relative h-[calc(100vh-72px)] w-full snap-start"
    >
      <VideoPlayer
        src={video.video_url}
        poster={video.thumbnail_url || undefined}
        autoPlay={isActive}
        isVisible={isActive}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <div className="absolute bottom-4 right-4 flex flex-col items-center gap-5">
        <button onClick={handleLike} className="flex flex-col items-center gap-1">
          <div
            className={cn(
              "rounded-full bg-black/30 p-3 backdrop-blur-sm transition-all",
              isLiked && "animate-heart-burst"
            )}
          >
            <Heart
              className={cn(
                "h-6 w-6",
                isLiked ? "fill-primary-500 text-primary-500" : "text-white"
              )}
            />
          </div>
          <span className="text-xs font-medium text-white">
            {formatCount(likeCount)}
          </span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <div className="rounded-full bg-black/30 p-3 backdrop-blur-sm">
            <MessageCircle className="h-6 w-6 text-white" />
          </div>
          <span className="text-xs font-medium text-white">
            {formatCount(video.comment_count)}
          </span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <div className="rounded-full bg-black/30 p-3 backdrop-blur-sm">
            <Share2 className="h-6 w-6 text-white" />
          </div>
          <span className="text-xs font-medium text-white">Share</span>
        </button>

        <ShopLookButton
          products={video.tagged_products}
          onShopLook={() => onShopLook(video)}
        />
      </div>

      <div className="absolute bottom-4 left-4 right-20">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-300">
            {video.creator?.avatar_url && (
              <img
                src={video.creator.avatar_url}
                alt=""
                className="h-full w-full rounded-full object-cover"
              />
            )}
          </div>
          <span className="text-sm font-bold text-white">
            @{video.creator?.full_name || "user"}
          </span>
        </div>
        {video.description && (
          <p className="mt-2 text-sm text-white/90 line-clamp-2">
            {video.description}
          </p>
        )}
      </div>
    </div>
  );
}
