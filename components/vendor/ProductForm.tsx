"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";
import { CATEGORIES, SIZES, COLORS } from "@/lib/utils/constants";

interface ProductFormProps {
  initialData?: {
    title: string;
    description: string;
    price: number;
    compare_at_price?: number;
    category: string;
    gender: string;
    sizes: string[];
    colors: string[];
    images: string[];
    inventory_count: number;
  };
  onSubmit: (data: FormData) => Promise<void>;
  isLoading?: boolean;
}

export function ProductForm({
  initialData,
  onSubmit,
  isLoading,
}: ProductFormProps) {
  const [selectedSizes, setSelectedSizes] = useState<string[]>(
    initialData?.sizes || []
  );
  const [selectedColors, setSelectedColors] = useState<string[]>(
    initialData?.colors || []
  );
  const [images, setImages] = useState<string[]>(initialData?.images || []);
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("sizes", JSON.stringify(selectedSizes));
    formData.set("colors", JSON.stringify(selectedColors));
    formData.set("images", JSON.stringify(images));
    await onSubmit(formData);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "product");

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (data.url) {
          setImages((prev) => [...prev, data.url]);
        }
      } catch {
        addToast({ title: "Failed to upload image", variant: "error" });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Product Title
          </label>
          <Input
            name="title"
            defaultValue={initialData?.title}
            placeholder="e.g., Oversized Denim Jacket"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            defaultValue={initialData?.description}
            placeholder="Describe your product..."
            rows={3}
            className="input-field resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Price (₦)
            </label>
            <Input
              name="price"
              type="number"
              defaultValue={initialData?.price}
              placeholder="45000"
              required
              min={1}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Compare at Price (₦)
            </label>
            <Input
              name="compare_at_price"
              type="number"
              defaultValue={initialData?.compare_at_price}
              placeholder="65000"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select name="category" label="Category">
            <option value="">Select category</option>
            {CATEGORIES.filter((c) => c !== "All").map((cat) => (
              <option key={cat} value={cat.toLowerCase()}>
                {cat}
              </option>
            ))}
          </Select>

          <Select name="gender" label="Gender">
            <option value="">Select gender</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="unisex">Unisex</option>
            <option value="kids">Kids</option>
          </Select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Sizes
          </label>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                  selectedSizes.includes(size)
                    ? "border-primary-500 bg-primary-50 text-primary-600"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Colors
          </label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => toggleColor(color)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                  selectedColors.includes(color)
                    ? "border-primary-500 bg-primary-50 text-primary-600"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Stock Quantity
          </label>
          <Input
            name="inventory_count"
            type="number"
            defaultValue={initialData?.inventory_count || 1}
            min={0}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Images
          </label>
          <div className="grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl bg-gray-100">
                <img
                  src={img}
                  alt=""
                  className="h-full w-full rounded-xl object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setImages((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  className="absolute -right-1 -top-1 rounded-full bg-red-500 p-0.5 text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 text-gray-400 transition-colors hover:border-primary-500 hover:text-primary-500">
              <Upload className="h-6 w-6" />
              <span className="mt-1 text-xs">Upload</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
        {isLoading
          ? "Saving..."
          : initialData
            ? "Update Product"
            : "Add Product"}
      </Button>
    </form>
  );
}
