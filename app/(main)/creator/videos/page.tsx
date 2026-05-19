"use client";

import { useState } from "react";
import { ArrowLeft, Plus, Tag } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { VideoUploader } from "@/components/creator/VideoUploader";
import { TagProductModal } from "@/components/creator/TagProductModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { Product, TaggedProduct } from "@/types/database.types";
import { formatPrice } from "@/lib/utils/formatPrice";

export default function CreatorVideosPage() {
  const [showUpload, setShowUpload] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  const [videoData, setVideoData] = useState<{
    video_url: string;
    thumbnail_url?: string;
    duration?: number;
  } | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [taggedProducts, setTaggedProducts] = useState<
    (TaggedProduct & { product_title?: string; price?: number })[]
  >([]);
  const [publishing, setPublishing] = useState(false);
  const { addToast } = useToast();

  const handleTagProduct = (product: Product) => {
    setTaggedProducts((prev) => [
      ...prev,
      {
        product_id: product.id,
        x_position: 0.5,
        y_position: 0.5,
        product_title: product.title,
        price: product.price,
      },
    ]);
  };

  const handlePublish = async () => {
    if (!videoData) return;

    setPublishing(true);
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          video_url: videoData.video_url,
          thumbnail_url: videoData.thumbnail_url,
          duration: videoData.duration,
          tagged_products: taggedProducts.map(
            ({ product_id, x_position, y_position }) => ({
              product_id,
              x_position,
              y_position,
            })
          ),
        }),
      });

      if (res.ok) {
        addToast({ title: "Video published!", variant: "success" });
        setShowUpload(false);
        setVideoData(null);
        setTitle("");
        setDescription("");
        setTaggedProducts([]);
      } else {
        addToast({ title: "Failed to publish", variant: "error" });
      }
    } catch {
      addToast({ title: "Something went wrong", variant: "error" });
    } finally {
      setPublishing(false);
    }
  };

  if (showUpload) {
    return (
      <div>
        <div className="sticky top-0 z-30 flex items-center gap-3 bg-white/90 px-4 py-3 backdrop-blur-lg">
          <button
            onClick={() => setShowUpload(false)}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-heading text-lg font-bold">Upload Video</h1>
        </div>

        <div className="space-y-6 px-4 py-4">
          {!videoData ? (
            <VideoUploader onUploadComplete={setVideoData} />
          ) : (
            <>
              <div className="rounded-2xl bg-green-50 p-3 text-center text-sm text-green-700">
                Video uploaded successfully!
              </div>

              <Input
                placeholder="Video title (optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                placeholder="Caption or description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field resize-none"
                rows={3}
              />

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">Tagged Products</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowTagModal(true)}
                    className="gap-1"
                  >
                    <Tag className="h-3.5 w-3.5" />
                    Tag Product
                  </Button>
                </div>

                {taggedProducts.length > 0 && (
                  <div className="space-y-2">
                    {taggedProducts.map((tp, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded-xl bg-gray-50 p-2"
                      >
                        <span className="text-sm">{tp.product_title}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-primary-500">
                            {tp.price ? formatPrice(tp.price) : ""}
                          </span>
                          <button
                            onClick={() =>
                              setTaggedProducts((prev) =>
                                prev.filter((_, idx) => idx !== i)
                              )
                            }
                            className="text-xs text-red-500"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Button
                onClick={handlePublish}
                disabled={publishing}
                className="w-full"
                size="lg"
              >
                {publishing ? "Publishing..." : "Publish Video"}
              </Button>
            </>
          )}
        </div>

        <TagProductModal
          open={showTagModal}
          onClose={() => setShowTagModal(false)}
          onSelect={handleTagProduct}
        />
      </div>
    );
  }

  return (
    <div>
      <Header title="My Videos" />
      <div className="px-4 py-4">
        <Button onClick={() => setShowUpload(true)} className="w-full gap-2">
          <Plus className="h-4 w-4" />
          Upload New Video
        </Button>

        <div className="mt-6">
          <p className="text-center text-sm text-gray-500">
            Your uploaded videos will appear here
          </p>
        </div>
      </div>
    </div>
  );
}
