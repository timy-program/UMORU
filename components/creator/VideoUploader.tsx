"use client";

import { useState, useRef } from "react";
import { Upload, Film, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

interface VideoUploaderProps {
  onUploadComplete: (data: {
    video_url: string;
    thumbnail_url?: string;
    duration?: number;
  }) => void;
}

export function VideoUploader({ onUploadComplete }: VideoUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addToast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      addToast({ title: "Please select a video file", variant: "error" });
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      addToast({
        title: "Video must be under 100MB",
        variant: "error",
      });
      return;
    }

    setVideoFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!videoFile) return;

    setUploading(true);
    setProgress(0);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "video" }),
      });
      const { uploadUrl, playbackId } = await res.json();

      if (uploadUrl) {
        const xhr = new XMLHttpRequest();
        xhr.upload.addEventListener("progress", (e) => {
          if (e.lengthComputable) {
            setProgress(Math.round((e.loaded / e.total) * 100));
          }
        });

        await new Promise<void>((resolve, reject) => {
          xhr.onload = () => resolve();
          xhr.onerror = () => reject();
          xhr.open("PUT", uploadUrl);
          xhr.setRequestHeader("Content-Type", videoFile.type);
          xhr.send(videoFile);
        });

        onUploadComplete({
          video_url: playbackId || uploadUrl,
          duration: undefined,
        });
        addToast({ title: "Video uploaded!", variant: "success" });
      }
    } catch {
      addToast({ title: "Upload failed", variant: "error" });
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-4">
      {previewUrl ? (
        <div className="relative aspect-[9/16] max-h-[400px] overflow-hidden rounded-2xl bg-black">
          <video
            src={previewUrl}
            className="h-full w-full object-contain"
            controls
          />
          <button
            onClick={() => {
              setVideoFile(null);
              setPreviewUrl(null);
            }}
            className="absolute right-2 top-2 rounded-full bg-black/50 p-1.5"
          >
            <X className="h-4 w-4 text-white" />
          </button>
        </div>
      ) : (
        <label
          className="flex aspect-[9/16] max-h-[400px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 transition-colors hover:border-primary-500"
          onClick={() => fileInputRef.current?.click()}
        >
          <Film className="h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm font-medium text-gray-600">
            Select a video
          </p>
          <p className="text-xs text-gray-400">MP4, MOV up to 100MB</p>
        </label>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {videoFile && (
        <>
          {uploading && (
            <div className="space-y-1">
              <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-primary-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500">{progress}% uploaded</p>
            </div>
          )}
          <Button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full gap-2"
            size="lg"
          >
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload Video"}
          </Button>
        </>
      )}
    </div>
  );
}
