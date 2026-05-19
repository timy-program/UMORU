import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from("videos")
    .select("*, creator:profiles(*)")
    .eq("id", params.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  await supabase
    .from("videos")
    .update({ view_count: (data.view_count || 0) + 1 })
    .eq("id", params.id);

  return NextResponse.json({ data });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerSupabaseClient();
  const body = await request.json();

  if (body.action === "like") {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await supabase.from("activities").insert({
      user_id: user.id,
      activity_type: "like",
      target_type: "video",
      target_id: params.id,
    });

    const { data: video } = await supabase
      .from("videos")
      .select("like_count")
      .eq("id", params.id)
      .single();

    await supabase
      .from("videos")
      .update({ like_count: (video?.like_count || 0) + 1 })
      .eq("id", params.id);

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
