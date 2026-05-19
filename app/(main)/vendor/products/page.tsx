"use client";

import { useState } from "react";
import { Plus, ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ProductForm } from "@/components/vendor/ProductForm";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { useProducts } from "@/lib/hooks/useProducts";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

export default function VendorProductsPage() {
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const { products, isLoading, mutate } = useProducts({ limit: 50 });
  const { addToast } = useToast();

  const handleSubmit = async (formData: FormData) => {
    setSaving(true);
    try {
      const body = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        price: Number(formData.get("price")),
        compare_at_price: formData.get("compare_at_price")
          ? Number(formData.get("compare_at_price"))
          : undefined,
        category: formData.get("category") as string,
        gender: formData.get("gender") as string,
        sizes: JSON.parse(formData.get("sizes") as string),
        colors: JSON.parse(formData.get("colors") as string),
        images: JSON.parse(formData.get("images") as string),
        inventory_count: Number(formData.get("inventory_count")) || 1,
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        addToast({ title: "Product added!", variant: "success" });
        setShowForm(false);
        mutate();
      } else {
        const data = await res.json();
        addToast({ title: data.error || "Failed to add product", variant: "error" });
      }
    } catch {
      addToast({ title: "Something went wrong", variant: "error" });
    } finally {
      setSaving(false);
    }
  };

  if (showForm) {
    return (
      <div>
        <div className="sticky top-0 z-30 flex items-center gap-3 bg-white/90 px-4 py-3 backdrop-blur-lg">
          <button
            onClick={() => setShowForm(false)}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-heading text-lg font-bold">Add Product</h1>
        </div>
        <div className="px-4 py-4">
          <ProductForm onSubmit={handleSubmit} isLoading={saving} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header title="My Products" />
      <div className="px-4 py-4">
        <Button onClick={() => setShowForm(true)} className="mb-4 w-full gap-2">
          <Plus className="h-4 w-4" />
          Add New Product
        </Button>
        <ProductGrid products={products} isLoading={isLoading} />
      </div>
    </div>
  );
}
