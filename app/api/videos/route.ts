import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = createServerSupabaseClient();
  const searchParams = request.nextUrl.searchParams;

  const limit = parseInt(searchParams.get("limit") || "10");
  const cursor = searchParams.get("cursor");
  const mine = searchParams.get("mine");

  let query = supabase
    .from("videos")
    .select("*, creator:profiles(*)")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (cursor) {
    query = query.lt("created_at", cursor);
  }

  if (mine) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) query = query.eq("creator_id", user.id);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const videos = data || [];
  const nextCursor =
    videos.length === limit ? videos[videos.length - 1].created_at : null;

  return NextResponse.json({ data: videos, next_cursor: nextCursor });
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
    .from("videos")
    .insert({
      creator_id: user.id,
      title: body.title,
      description: body.description,
      video_url: body.video_url,
      thumbnail_url: body.thumbnail_url,
      duration: body.duration,
      tagged_products: body.tagged_products || [],
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
