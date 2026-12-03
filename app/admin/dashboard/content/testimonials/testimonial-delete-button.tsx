"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminActionButton from "@/components/admin/action-button";
import { deleteTestimonialAction } from "./actions";

type Props = {
  testimonialId: string;
};

export default function TestimonialDeleteButton({
  testimonialId,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?"
    );

    if (!confirmed) return;

    setLoading(true);
    setError("");

    try {
      await deleteTestimonialAction(testimonialId);

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete testimonial."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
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
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}