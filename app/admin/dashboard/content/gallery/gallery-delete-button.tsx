
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteGalleryItemAction } from "./actions";

type GalleryDeleteButtonProps = {
  id: string;
  title: string;
};

export default function GalleryDeleteButton({
  id,
  title,
}: GalleryDeleteButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError("");

      const result = await deleteGalleryItemAction(id);

      if (!result.success) {
        setError(result.message);
        return;
      }

      router.refresh();
    } catch (err) {
      console.error("Gallery delete error:", err);
      setError("Unable to delete gallery item. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDelete}
        disabled={loading}
        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>

      {error && (
        <p className="mt-1 max-w-40 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
