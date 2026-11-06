"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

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
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        title="Delete service"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4" />
        )}
      </button>

      {errorMessage && (
        <p className="max-w-40 text-right text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
}