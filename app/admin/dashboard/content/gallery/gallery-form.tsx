
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createGalleryItemAction,
  updateGalleryItemAction,
  uploadGalleryImageAction,
} from "./actions";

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
};

type GalleryFormProps = {
  item?: GalleryItem;
  onClose: () => void;
};

export default function GalleryForm({
  item,
  onClose,
}: GalleryFormProps) {
  const router = useRouter();
  const isEditing = Boolean(item);

  const [title, setTitle] = useState(item?.title ?? "");
  const [slug, setSlug] = useState(item?.slug ?? "");
  const [description, setDescription] = useState(
    item?.description ?? ""
  );
  const [imageUrl, setImageUrl] = useState(item?.imageUrl ?? "");
  const [altText, setAltText] = useState(item?.altText ?? "");
  const [category, setCategory] = useState(item?.category ?? "");
  const [status, setStatus] = useState<
    "DRAFT" | "PUBLISHED" | "ARCHIVED"
  >(item?.status ?? "DRAFT");
  const [isFeatured, setIsFeatured] = useState(
    item?.isFeatured ?? false
  );
  const [sortOrder, setSortOrder] = useState(
    String(item?.sortOrder ?? 0)
  );

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!title.trim() || isEditing) return;

    const generatedSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    setSlug(generatedSlug);
  }, [title, isEditing]);

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setError("");
    setSuccess("");

    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  }

  async function handleImageUpload() {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const uploadData = new FormData();
      uploadData.append("file", selectedFile);

      const result = await uploadGalleryImageAction(uploadData);

      if (!result.success || !result.imageUrl) {
        setError(result.message);
        return;
      }

      setImageUrl(result.imageUrl);
      setSelectedFile(null);
      setSuccess("Image uploaded successfully.");

    } catch (err) {
      console.error("Image upload error:", err);
      setError("Unable to upload image. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!title.trim() || !slug.trim() || !imageUrl.trim()) {
      setError("Title, slug and uploaded image are required.");
      return;
    }

    try {
      setLoading(true);

      const formData = {
        title: title.trim(),
        slug: slug.trim(),
        description: description.trim() || null,
        imageUrl: imageUrl.trim(),
        altText: altText.trim() || null,
        category: category.trim() || null,
        status,
        isFeatured,
        sortOrder: Number(sortOrder) || 0,
      };

      const result =
        isEditing && item
          ? await updateGalleryItemAction(item.id, formData)
          : await createGalleryItemAction(formData);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setSuccess(result.message);
      router.refresh();

      setTimeout(() => {
        onClose();
      }, 700);

    } catch (err) {
      console.error("Gallery form error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* HEADER */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {isEditing ? "Edit Construction Equipment" : "Add Construction Equipment"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage your website gallery content.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading || uploading}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
          >
            ✕
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          {/* TITLE */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Gallery Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter gallery title"
              required
              maxLength={180}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* SLUG */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Slug *
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="gallery-item-name"
              required
              maxLength={200}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <p className="mt-1 text-xs text-gray-400">
              Automatically generated from the title. You can edit it.
            </p>
          </div>

          {/* IMAGE UPLOAD */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Gallery Image *
            </label>

            <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-5">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                disabled={uploading || loading}
                className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-blue-700"
              />

              <p className="mt-2 text-xs text-gray-500">
                JPG, PNG or WEBP. Maximum file size: 5 MB.
              </p>

              {selectedFile && (
                <div className="mt-4 rounded-lg bg-white p-3">
                  <p className="text-sm font-medium text-gray-700">
                    Selected: {selectedFile.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                  <button
                    type="button"
                    onClick={handleImageUpload}
                    disabled={uploading || loading}
                    className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    {uploading ? "Uploading..." : "Upload Image"}
                  </button>
                </div>
              )}
            </div>

            {imageUrl && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-gray-500">
                  Uploaded Image Preview
                </p>
                <img
                  src={imageUrl}
                  alt={altText || "Gallery preview"}
                  className="h-48 w-full rounded-xl border border-gray-200 object-cover"
                />
                <p className="mt-2 break-all text-xs text-green-700">
                  Image uploaded and ready to save.
                </p>
              </div>
            )}

            {!imageUrl && (
              <p className="mt-2 text-xs text-amber-600">
                Please upload an image before saving this gallery item.
              </p>
            )}
          </div>

          {/* ALT TEXT */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Image Alt Text
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Describe the image"
              maxLength={255}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Vehicle, Equipment, Event..."
              maxLength={120}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter image description..."
              rows={4}
              className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* STATUS */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Status
            </label>
            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value as
                    | "DRAFT"
                    | "PUBLISHED"
                    | "ARCHIVED"
                )
              }
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>

          {/* SORT ORDER */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Sort Order
            </label>
            <input
              type="number"
              min="0"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* FEATURED */}
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            <span>
              <span className="block text-sm font-semibold text-gray-800">
                Featured Image
              </span>
              <span className="block text-xs text-gray-500">
                Highlight this item on the website.
              </span>
            </span>
          </label>

          {/* ERROR */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* BUTTONS */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={loading || uploading}
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || uploading}
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : isEditing
                  ? "Update Gallery Item"
                  : "Create Gallery Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
