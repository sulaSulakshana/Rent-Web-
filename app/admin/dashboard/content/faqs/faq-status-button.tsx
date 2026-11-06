
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { toggleFAQStatusAction } from "./actions";

type FAQStatusButtonProps = {
  id: string;
  isPublished: boolean;
};

export default function FAQStatusButton({
  id,
  isPublished,
}: FAQStatusButtonProps) {
  const router = useRouter();

  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState("");

  async function handleToggle() {
    setIsUpdating(true);
    setError("");

    try {
      await toggleFAQStatusAction(id, !isPublished);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update FAQ status."
      );
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleToggle}
        disabled={isUpdating}
        className={`rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-50 ${
          isPublished
            ? "border border-orange-200 text-orange-600 hover:bg-orange-50"
            : "border border-green-200 text-green-600 hover:bg-green-50"
        }`}
      >
        {isUpdating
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
