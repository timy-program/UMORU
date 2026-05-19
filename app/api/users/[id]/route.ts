import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerSupabaseClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  let vendorData = null;
  if (profile.role === "vendor") {
    const { data } = await supabase
      .from("vendors")
      .select("*")
      .eq("id", params.id)
      .single();
    vendorData = data;
  }

  return NextResponse.json({
    data: {
      ...profile,
      vendor: vendorData,
    },
  });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.id !== params.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const { data, error } = await supabase
    .from("profiles")
    .update({
      full_name: body.full_name,
      phone: body.phone,
      avatar_url: body.avatar_url,
      bio: body.bio,
      location: body.location,
      bank_code: body.bank_code,
      account_number: body.account_number,
      account_name: body.account_name,
      updated_at: new Date().toISOString(),
    })
    .eq("id", params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
