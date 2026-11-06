"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { changeCategoryStatusAction } from "./actions";

type CategoryStatusButtonProps = {
  categoryId: string;
  isActive: boolean;
};

export default function CategoryStatusButton({
  categoryId,
  isActive,
}: CategoryStatusButtonProps) {
  const router = useRouter();

  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState("");

  async function handleStatusChange() {
    setIsUpdating(true);
    setMessage("");

    try {
      const result = await changeCategoryStatusAction(
        categoryId,
        !isActive
      );

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      setMessage("Failed to update category status.");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={handleStatusChange}
        disabled={isUpdating}
        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
          isActive
            ? "bg-green-100 text-green-700 hover:bg-green-200"
            : "bg-red-100 text-red-700 hover:bg-red-200"
        }`}
      >
        {isUpdating
          ? "Updating..."
          : isActive
            ? "Active"
            : "Inactive"}
      </button>

      {message && (
        <p className="max-w-32 text-xs text-red-600">
          {message}
        </p>
      )}
    </div>
  );
}