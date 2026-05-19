"use client";

import useSWR from "swr";
import { Product } from "@/types/database.types";
import { PaginatedResponse } from "@/types/api.types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useProducts(params?: {
  page?: number;
  limit?: number;
  category?: string;
  gender?: string;
  search?: string;
}) {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.category && params.category !== "All")
    searchParams.set("category", params.category);
  if (params?.gender) searchParams.set("gender", params.gender);
  if (params?.search) searchParams.set("search", params.search);

  const query = searchParams.toString();
  const { data, error, isLoading, mutate } = useSWR<PaginatedResponse<Product>>(
    `/api/products${query ? `?${query}` : ""}`,
    fetcher
  );

  return {
    products: data?.data || [],
    pagination: data?.pagination,
    error,
    isLoading,
    mutate,
  };
}

export function useProduct(id: string) {
  const { data, error, isLoading } = useSWR<{ data: Product }>(
    id ? `/api/products/${id}` : null,
    fetcher
  );

  return {
    product: data?.data,
    error,
    isLoading,
  };
}
