"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import AdminActionButton from "@/components/admin/action-button";

import { deleteServiceAction } from "./actions";

type ServiceDeleteButtonProps = {
  id: string;
  name: string;
};

export default function ServiceDeleteButton({
  id,
  name,
}: ServiceDeleteButtonProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"?`
    );

    if (!confirmed) return;

    setErrorMessage("");

    startTransition(async () => {
      const result = await deleteServiceAction(id);

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <AdminActionButton
        type="button"
        variant="delete"
        onClick={handleDelete}
        disabled={isPending}
        title="Delete service"
        isLoading={isPending}
      >
        Delete
      </AdminActionButton>

      {errorMessage && (
        <p className="max-w-40 text-right text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
}