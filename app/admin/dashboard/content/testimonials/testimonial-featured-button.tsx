
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toggleTestimonialFeaturedAction } from "./actions";

type Props = {
  testimonialId: string;
  isFeatured: boolean;
};

export default function TestimonialFeaturedButton({
  testimonialId,
  isFeatured,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleToggle() {
    setLoading(true);
    setError("");

    try {
      await toggleTestimonialFeaturedAction(
        testimonialId,
        !isFeatured
      );

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update featured status."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleToggle}
        disabled={loading}
        className={`rounded-lg px-3 py-2 text-xs font-medium disabled:opacity-50 ${
          isFeatured
            ? "bg-orange-50 text-orange-700 hover:bg-orange-100"
            : "bg-blue-50 text-blue-700 hover:bg-blue-100"
        }`}
      >
        {loading
          ? "Updating..."
          : isFeatured
            ? "Remove Featured"
            : "Make Featured"}
      </button>

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
