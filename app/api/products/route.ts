import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const searchParams = request.nextUrl.searchParams;

  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const category = searchParams.get("category");
  const gender = searchParams.get("gender");
  const search = searchParams.get("search");
  const mine = searchParams.get("mine");

  const offset = (page - 1) * limit;

  let query = supabase
    .from("products")
    .select("*, vendor:vendors(*)", { count: "exact" })
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (category) query = query.ilike("category", `%${category}%`);
  if (gender) query = query.eq("gender", gender);
  if (search) query = query.ilike("title", `%${search}%`);

  if (mine) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) query = query.eq("vendor_id", user.id);
  }

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    data: data || [],
    pagination: {
      page,
      limit,
      total: count || 0,
      pages: Math.ceil((count || 0) / limit),
    },
  });
}

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const { data, error } = await supabase
    .from("products")
    .insert({
      vendor_id: user.id,
      title: body.title,
      description: body.description,
      price: body.price,
      compare_at_price: body.compare_at_price,
      category: body.category,
      subcategory: body.subcategory,
      gender: body.gender,
      sizes: body.sizes || [],
      colors: body.colors || [],
      images: body.images || [],
      inventory_count: body.inventory_count || 1,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
