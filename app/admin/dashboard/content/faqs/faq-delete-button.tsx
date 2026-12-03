
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AdminActionButton from "@/components/admin/action-button";
import { deleteFAQAction } from "./actions";

type FAQDeleteButtonProps = {
  id: string;
};

export default function FAQDeleteButton({
  id,
}: FAQDeleteButtonProps) {
  const router = useRouter();

  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this FAQ?"
    );

    if (!confirmed) return;

    setIsDeleting(true);
    setError("");

    try {
      await deleteFAQAction(id);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete FAQ."
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div>
      <AdminActionButton
        type="button"
        variant="delete"
        onClick={handleDelete}
        disabled={isDeleting}
        isLoading={isDeleting}
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </AdminActionButton>

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
