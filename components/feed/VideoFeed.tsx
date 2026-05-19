"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Video } from "@/types/database.types";
import { VideoCard } from "./VideoCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Video as VideoIcon } from "lucide-react";

interface VideoFeedProps {
  videos: Video[];
  isLoading: boolean;
  onLoadMore?: () => void;
  onShopLook: (video: Video) => void;
  onLike: (videoId: string) => void;
}

export function VideoFeed({
  videos,
  isLoading,
  onLoadMore,
  onShopLook,
  onLike,
}: VideoFeedProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const itemHeight = containerRef.current.clientHeight;
    const newIndex = Math.round(scrollTop / itemHeight);
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }

    if (
      onLoadMore &&
      containerRef.current.scrollHeight - scrollTop - itemHeight < itemHeight
    ) {
      onLoadMore();
    }
  }, [activeIndex, onLoadMore]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  if (isLoading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  if (videos.length === 0) {
    return (
      <EmptyState
        icon={VideoIcon}
        title="No videos yet"
        description="Be the first to upload a video and showcase your style!"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-[calc(100vh-72px)] snap-y snap-mandatory overflow-y-scroll hide-scrollbar"
    >
      {videos.map((video, index) => (
        <VideoCard
          key={video.id}
          video={video}
          isActive={index === activeIndex}
          onShopLook={onShopLook}
          onLike={onLike}
        />
      ))}
    </div>
  );
}
