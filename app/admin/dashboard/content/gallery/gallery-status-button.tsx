
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { changeGalleryItemStatusAction } from "./actions";

type GalleryStatusButtonProps = {
  id: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

export default function GalleryStatusButton({
  id,
  status,
}: GalleryStatusButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleStatusChange(
    newStatus: "DRAFT" | "PUBLISHED" | "ARCHIVED"
  ) {
    if (newStatus === status) return;

    try {
      setLoading(true);
      setError("");

      const result = await changeGalleryItemStatusAction(
        id,
        newStatus
      );

      if (!result.success) {
        setError(result.message);
        return;
      }

      router.refresh();
    } catch (err) {
      console.error("Gallery status update error:", err);
      setError("Unable to update status. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <select
        value={status}
        disabled={loading}
        onChange={(e) =>
          handleStatusChange(
            e.target.value as
              | "DRAFT"
              | "PUBLISHED"
              | "ARCHIVED"
          )
        }
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none transition focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="DRAFT">Draft</option>
        <option value="PUBLISHED">Published</option>
        <option value="ARCHIVED">Archived</option>
      </select>

      {loading && (
        <p className="mt-1 text-xs text-blue-600">
          Updating...
        </p>
      )}

      {error && (
        <p className="mt-1 max-w-40 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
