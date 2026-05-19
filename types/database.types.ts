export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "buyer" | "vendor" | "creator" | "rider";
export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type CommissionStatus = "pending" | "paid" | "cancelled";
export type Gender = "men" | "women" | "unisex" | "kids";
export type ActivityType = "view" | "like" | "share" | "purchase";
export type TargetType = "product" | "video" | "vendor";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  bio: string | null;
  location: string | null;
  bank_code: string | null;
  account_number: string | null;
  account_name: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Vendor {
  id: string;
  store_name: string;
  store_logo: string | null;
  store_banner: string | null;
  store_description: string | null;
  address: string | null;
  business_reg_number: string | null;
  rating: number;
  total_sales: number;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  vendor_id: string;
  title: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  category: string | null;
  subcategory: string | null;
  gender: Gender | null;
  sizes: string[];
  colors: string[];
  images: string[];
  inventory_count: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  vendor?: Vendor;
}

export interface TaggedProduct {
  product_id: string;
  x_position: number;
  y_position: number;
  product_title?: string;
  price?: number;
}

export interface Video {
  id: string;
  creator_id: string;
  title: string | null;
  description: string | null;
  video_url: string;
  thumbnail_url: string | null;
  duration: number | null;
  tagged_products: TaggedProduct[];
  view_count: number;
  like_count: number;
  comment_count: number;
  share_count: number;
  is_trending: boolean;
  created_at: string;
  creator?: Profile;
  is_liked_by_user?: boolean;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  phone: string;
}

export interface Order {
  id: string;
  order_number: string;
  buyer_id: string;
  vendor_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total_amount: number;
  delivery_fee: number;
  grand_total: number;
  status: OrderStatus;
  creator_id: string | null;
  commission_amount: number;
  shipping_address: ShippingAddress;
  tracking_number: string | null;
  tracking_url: string | null;
  paid_at: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  created_at: string;
  product?: Product;
  buyer?: Profile;
  vendor?: Vendor;
}

export interface Commission {
  id: string;
  creator_id: string;
  order_id: string;
  amount: number;
  status: CommissionStatus;
  paid_at: string | null;
  created_at: string;
  order?: Order;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  creator_id: string | null;
  created_at: string;
  updated_at: string;
  product?: Product;
}

export interface Activity {
  id: string;
  user_id: string;
  activity_type: ActivityType;
  target_type: TargetType;
  target_id: string;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & { id: string };
        Update: Partial<Profile>;
      };
      vendors: {
        Row: Vendor;
        Insert: Partial<Vendor> & { id: string; store_name: string };
        Update: Partial<Vendor>;
      };
      products: {
        Row: Product;
        Insert: Omit<Product, "id" | "created_at" | "updated_at" | "is_active"> & {
          id?: string;
        };
        Update: Partial<Product>;
      };
      videos: {
        Row: Video;
        Insert: Omit<Video, "id" | "created_at" | "view_count" | "like_count" | "comment_count" | "share_count" | "is_trending"> & {
          id?: string;
        };
        Update: Partial<Video>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, "id" | "created_at"> & { id?: string };
        Update: Partial<Order>;
      };
      commissions: {
        Row: Commission;
        Insert: Omit<Commission, "id" | "created_at"> & { id?: string };
        Update: Partial<Commission>;
      };
      cart_items: {
        Row: CartItem;
        Insert: Omit<CartItem, "id" | "created_at" | "updated_at"> & {
          id?: string;
        };
        Update: Partial<CartItem>;
      };
      activities: {
        Row: Activity;
        Insert: Omit<Activity, "id" | "created_at"> & { id?: string };
        Update: Partial<Activity>;
      };
    };
  };
}
