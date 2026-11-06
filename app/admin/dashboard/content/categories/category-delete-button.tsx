"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteCategoryAction } from "./actions";

type CategoryDeleteButtonProps = {
  categoryId: string;
  categoryName: string;
};

export default function CategoryDeleteButton({
  categoryId,
  categoryName,
}: CategoryDeleteButtonProps) {
  const router = useRouter();

  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${categoryName}"?`
    );

    if (!confirmed) return;

    setIsDeleting(true);
    setMessage("");

    try {
      const result = await deleteCategoryAction(categoryId);

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      setMessage("Failed to delete category. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>

      {message && (
        <p className="max-w-48 text-xs text-red-600">
          {message}
        </p>
      )}
    </div>
  );
}