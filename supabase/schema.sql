-- FUSHION Database Schema
-- Run this in your Supabase SQL editor

-- USERS (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT UNIQUE,
  avatar_url TEXT,
  role TEXT CHECK (role IN ('buyer', 'vendor', 'creator', 'rider')) DEFAULT 'buyer',
  bio TEXT,
  location TEXT,
  bank_code TEXT,
  account_number TEXT,
  account_name TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- VENDORS (specific to vendor role)
CREATE TABLE public.vendors (
  id UUID PRIMARY KEY REFERENCES profiles(id),
  store_name TEXT NOT NULL,
  store_logo TEXT,
  store_banner TEXT,
  store_description TEXT,
  address TEXT,
  business_reg_number TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  total_sales INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- PRODUCTS
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  compare_at_price DECIMAL(10,2),
  category TEXT,
  subcategory TEXT,
  gender TEXT CHECK (gender IN ('men', 'women', 'unisex', 'kids')),
  sizes TEXT[],
  colors TEXT[],
  images TEXT[] NOT NULL,
  inventory_count INT DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- VIDEOS (entertainment core)
CREATE TABLE public.videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration INT,
  tagged_products JSONB DEFAULT '[]',
  view_count INT DEFAULT 0,
  like_count INT DEFAULT 0,
  comment_count INT DEFAULT 0,
  share_count INT DEFAULT 0,
  is_trending BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ORDERS
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  buyer_id UUID REFERENCES profiles(id),
  vendor_id UUID REFERENCES vendors(id),
  product_id UUID REFERENCES products(id),
  quantity INT DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  delivery_fee DECIMAL(10,2) DEFAULT 0,
  grand_total DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN (
    'pending', 'paid', 'processing',
    'shipped', 'delivered', 'cancelled', 'refunded'
  )) DEFAULT 'pending',
  creator_id UUID REFERENCES profiles(id),
  commission_amount DECIMAL(10,2) DEFAULT 0,
  shipping_address JSONB NOT NULL,
  tracking_number TEXT,
  tracking_url TEXT,
  paid_at TIMESTAMPTZ,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- COMMISSIONS (creator earnings)
CREATE TABLE public.commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES profiles(id),
  order_id UUID REFERENCES orders(id),
  amount DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('pending', 'paid', 'cancelled')) DEFAULT 'pending',
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- CART (temporary, stored in DB for cross-device sync)
CREATE TABLE public.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INT DEFAULT 1,
  creator_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- ACTIVITIES (feed/recommendation engine)
CREATE TABLE public.activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  activity_type TEXT CHECK (activity_type IN ('view', 'like', 'share', 'purchase')),
  target_type TEXT CHECK (target_type IN ('product', 'video', 'vendor')),
  target_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES
CREATE INDEX idx_products_vendor ON products(vendor_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_videos_creator ON videos(creator_id);
CREATE INDEX idx_videos_trending ON videos(is_trending) WHERE is_trending = TRUE;
CREATE INDEX idx_orders_buyer ON orders(buyer_id);
CREATE INDEX idx_orders_vendor ON orders(vendor_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_activities_user ON activities(user_id);
CREATE INDEX idx_activities_target ON activities(target_type, target_id);

-- ROW LEVEL SECURITY
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES
CREATE POLICY "Profiles viewable by all" ON profiles FOR SELECT USING (true);
CREATE POLICY "Profiles updatable by owner" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Profiles insertable" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Vendors viewable by all" ON vendors FOR SELECT USING (true);
CREATE POLICY "Vendors modifiable by owner" ON vendors FOR ALL USING (auth.uid() = id);

CREATE POLICY "Products viewable by all" ON products FOR SELECT USING (true);
CREATE POLICY "Products modifiable by vendor" ON products FOR ALL USING (auth.uid() = vendor_id);

CREATE POLICY "Videos viewable by all" ON videos FOR SELECT USING (true);
CREATE POLICY "Videos modifiable by creator" ON videos FOR ALL USING (auth.uid() = creator_id);

CREATE POLICY "Orders viewable by buyer or vendor" ON orders
  FOR SELECT USING (auth.uid() = buyer_id OR auth.uid() = vendor_id);
CREATE POLICY "Orders insertable by buyer" ON orders
  FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "Orders updatable by vendor" ON orders
  FOR UPDATE USING (auth.uid() = vendor_id);

CREATE POLICY "Commissions viewable by creator" ON commissions
  FOR SELECT USING (auth.uid() = creator_id);

CREATE POLICY "Cart items by owner" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Activities by owner" ON activities
  FOR ALL USING (auth.uid() = user_id);

-- TRIGGER: Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, role)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'phone',
    COALESCE(new.raw_user_meta_data->>'role', 'buyer')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
