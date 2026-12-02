
import { getAllGalleryItems } from "@/lib/prisma/gallery";
import GalleryAddButton from "./gallery-add-button";
import GalleryPageContent from "./page-content";

export const instant = false;

export default async function GalleryPage() {
  const items = await getAllGalleryItems();

  const totalItems = items.length;
  const publishedItems = items.filter(
    (item) => item.status === "PUBLISHED"
  ).length;
  const draftItems = items.filter(
    (item) => item.status === "DRAFT"
  ).length;
  const featuredItems = items.filter(
    (item) => item.isFeatured
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Gallery Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage rental photos and gallery images for your website.
        </p>
      </div>

      <GalleryAddButton />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Total Images</p>
          <p className="mt-3 text-3xl font-bold text-gray-900">
            {totalItems}
          </p>
          <p className="mt-1 text-xs text-gray-400">All gallery items</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Published</p>
          <p className="mt-3 text-3xl font-bold text-green-600">
            {publishedItems}
          </p>
          <p className="mt-1 text-xs text-gray-400">Visible on website</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Drafts</p>
          <p className="mt-3 text-3xl font-bold text-amber-600">
            {draftItems}
          </p>
          <p className="mt-1 text-xs text-gray-400">Unpublished items</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Featured</p>
          <p className="mt-3 text-3xl font-bold text-blue-600">
            {featuredItems}
          </p>
          <p className="mt-1 text-xs text-gray-400">Highlighted images</p>
        </div>
      </div>

      <GalleryPageContent items={items} />
    </div>
  );
}
