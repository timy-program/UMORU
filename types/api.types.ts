import { Product, Video, Order, Profile, Vendor } from "./database.types";

export interface ApiResponse<T> {
  data: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CursorPaginatedResponse<T> {
  data: T[];
  next_cursor: string | null;
}

export interface ProductWithVendor extends Product {
  vendor: Pick<Vendor, "id" | "store_name" | "rating">;
}

export interface VideoWithCreator extends Video {
  creator: Pick<Profile, "id" | "full_name" | "avatar_url">;
  is_liked_by_user: boolean;
}

export interface OrderWithDetails extends Order {
  product: Product;
  buyer: Profile;
}

export interface CreateOrderRequest {
  items: {
    product_id: string;
    quantity: number;
    creator_id?: string;
  }[];
  shipping_address: {
    street: string;
    city: string;
    state: string;
    phone: string;
  };
}

export interface CreateOrderResponse {
  order_id: string;
  order_number: string;
  payment_reference: string;
  payment_url: string;
  grand_total: number;
}

export interface CreateProductRequest {
  title: string;
  description?: string;
  price: number;
  compare_at_price?: number;
  category?: string;
  subcategory?: string;
  gender?: string;
  sizes?: string[];
  colors?: string[];
  images: string[];
  inventory_count?: number;
}

export interface CreateVideoRequest {
  title?: string;
  description?: string;
  video_url: string;
  thumbnail_url?: string;
  duration?: number;
  tagged_products?: {
    product_id: string;
    x_position: number;
    y_position: number;
  }[];
}

export interface PaystackWebhookBody {
  event: string;
  data: {
    reference: string;
    amount: number;
    status: string;
    metadata: {
      order_id: string;
      cart_items?: {
        product_id: string;
        quantity: number;
        creator_id?: string;
      }[];
    };
  };
}
