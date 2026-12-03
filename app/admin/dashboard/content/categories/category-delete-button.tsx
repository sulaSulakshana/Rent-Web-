"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminActionButton from "@/components/admin/action-button";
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
      `Are you sure you want to delete "${categoryName}" and all services in this category? This action cannot be undone.`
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
      <AdminActionButton
        type="button"
        variant="delete"
        onClick={handleDelete}
        disabled={isDeleting}
        isLoading={isDeleting}
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </AdminActionButton>

      {message && (
        <p className="max-w-48 text-xs text-red-600">
          {message}
        </p>
      )}
    </div>
  );
}