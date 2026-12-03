"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AdminActionButton from "@/components/admin/action-button";
import { deleteBlogPostAction } from "./blog-post-actions";

type Props = {
  postId: string;
  postTitle: string;
};

export default function BlogPostDeleteButton({
  postId,
  postTitle,
}: Props) {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${postTitle}"?`
    );

    if (!confirmed) return;

    setIsLoading(true);
    setMessage("");

    try {
      const result = await deleteBlogPostAction(postId);

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      router.refresh();
    } catch {
      setMessage("Failed to delete blog post.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <AdminActionButton
        type="button"
        variant="delete"
        onClick={handleDelete}
        disabled={isLoading}
        isLoading={isLoading}
      >
        {isLoading ? "Deleting..." : "Delete"}
      </AdminActionButton>

      {message && (
        <p className="max-w-40 text-right text-xs text-red-600">
          {message}
        </p>
      )}
    </div>
  );
}