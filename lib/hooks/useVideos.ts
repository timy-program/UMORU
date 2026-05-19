"use client";

import useSWR from "swr";
import { Video } from "@/types/database.types";
import { CursorPaginatedResponse } from "@/types/api.types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useVideoFeed(limit = 10) {
  const { data, error, isLoading, mutate } = useSWR<
    CursorPaginatedResponse<Video>
  >(`/api/videos?limit=${limit}`, fetcher);

  return {
    videos: data?.data || [],
    nextCursor: data?.next_cursor,
    error,
    isLoading,
    mutate,
  };
}

export function useVideo(id: string) {
  const { data, error, isLoading } = useSWR<{ data: Video }>(
    id ? `/api/videos/${id}` : null,
    fetcher
  );

  return {
    video: data?.data,
    error,
    isLoading,
  };
}
