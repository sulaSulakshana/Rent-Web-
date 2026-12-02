
"use client";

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
  return (
    <GalleryTable items={items} />
  );
}
