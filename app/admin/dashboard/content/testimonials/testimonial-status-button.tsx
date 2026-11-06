
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toggleTestimonialStatusAction } from "./actions";

type Props = {
  testimonialId: string;
  isPublished: boolean;
};

export default function TestimonialStatusButton({
  testimonialId,
  isPublished,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleToggle() {
    setLoading(true);
    setError("");

    try {
      await toggleTestimonialStatusAction(
        testimonialId,
        !isPublished
      );

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update testimonial status."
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
          isPublished
            ? "bg-orange-50 text-orange-700 hover:bg-orange-100"
            : "bg-green-50 text-green-700 hover:bg-green-100"
        }`}
      >
        {loading
          ? "Updating..."
          : isPublished
            ? "Unpublish"
            : "Publish"}
      </button>

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
