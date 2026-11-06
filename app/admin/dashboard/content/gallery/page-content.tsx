
"use client";

import { useState } from "react";
import GalleryForm from "./gallery-form";
import GalleryTable from "./gallery-table";

type GalleryItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  imageUrl: string;
  altText: string | null;
  category: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  sortOrder: number;
  createdAt: Date;
};

type GalleryPageContentProps = {
  items: GalleryItem[];
};

export default function GalleryPageContent({
  items,
}: GalleryPageContentProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-5">
      {/* ADD GALLERY BUTTON */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <span className="text-lg">+</span>
          Add Gallery Item
        </button>
      </div>

      {/* GALLERY TABLE */}
      <GalleryTable items={items} />

      {/* CREATE MODAL */}
      {showForm && (
        <GalleryForm onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
