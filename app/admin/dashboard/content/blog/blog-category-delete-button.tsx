
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminActionButton from "@/components/admin/action-button";
import { deleteBlogCategoryAction } from "./actions";

interface Props {
  categoryId: string;
  categoryName: string;
  postCount: number;
}

export default function BlogCategoryDeleteButton({
  categoryId,
  categoryName,
  postCount,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (postCount > 0) {
      setError(
        "This category has blog posts. Please move or remove those posts before deleting the category."
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${categoryName}"?`
    );

    if (!confirmed) return;

    setLoading(true);
    setError("");

    try {
      const result = await deleteBlogCategoryAction(categoryId);

      if (!result.success) {
        setError(result.message);
        return;
      }

      router.refresh();
    } catch {
      setError("Unable to delete category. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-1">
      <AdminActionButton
        type="button"
        variant="delete"
        onClick={handleDelete}
        disabled={loading}
        isLoading={loading}
      >
        {loading ? "Deleting..." : "Delete"}
      </AdminActionButton>

      {error && (
        <p className="max-w-52 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
