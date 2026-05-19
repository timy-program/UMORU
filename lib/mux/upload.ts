interface MuxUploadResponse {
  id: string;
  url: string;
}

export async function createMuxUploadUrl(): Promise<MuxUploadResponse> {
  const response = await fetch("https://api.mux.com/video/v1/uploads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(
        `${process.env.MUX_TOKEN_ID}:${process.env.MUX_TOKEN_SECRET}`
      ).toString("base64")}`,
    },
    body: JSON.stringify({
      cors_origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
      new_asset_settings: {
        playback_policy: ["public"],
        encoding_tier: "baseline",
      },
    }),
  });
  const data = await response.json();
  return { id: data.data.id, url: data.data.url };
}

export async function getMuxAsset(uploadId: string) {
  const response = await fetch(
    `https://api.mux.com/video/v1/uploads/${uploadId}`,
    {
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${process.env.MUX_TOKEN_ID}:${process.env.MUX_TOKEN_SECRET}`
        ).toString("base64")}`,
      },
    }
  );
  return response.json();
}
