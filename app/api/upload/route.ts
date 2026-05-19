import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getCloudinarySignature } from "@/lib/cloudinary/upload";
import { createMuxUploadUrl } from "@/lib/mux/upload";

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const type = (formData.get("type") as string) || "product";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    try {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

      const { uploadToCloudinary } = await import("@/lib/cloudinary/upload");
      const result = await uploadToCloudinary(base64, type);

      return NextResponse.json({
        url: result.secure_url,
        public_id: result.public_id,
      });
    } catch {
      return NextResponse.json(
        { error: "Upload failed" },
        { status: 500 }
      );
    }
  }

  const body = await request.json();

  if (body.type === "video") {
    try {
      const { id, url } = await createMuxUploadUrl();
      return NextResponse.json({
        uploadUrl: url,
        uploadId: id,
        playbackId: id,
      });
    } catch {
      return NextResponse.json(
        { error: "Failed to create upload URL" },
        { status: 500 }
      );
    }
  }

  if (body.type === "image-signature") {
    try {
      const signature = await getCloudinarySignature();
      return NextResponse.json(signature);
    } catch {
      return NextResponse.json(
        { error: "Failed to generate signature" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
