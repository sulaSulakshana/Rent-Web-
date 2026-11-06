"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { changeServiceStatusAction } from "./actions";

type ServiceStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

type ServiceStatusButtonProps = {
  id: string;
  status: ServiceStatus;
};

export default function ServiceStatusButton({
  id,
  status,
}: ServiceStatusButtonProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  function handleStatusChange(newStatus: ServiceStatus) {
    setErrorMessage("");

    startTransition(async () => {
      const result = await changeServiceStatusAction(id, newStatus);

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="relative">
        <select
          value={status}
          disabled={isPending}
          onChange={(event) =>
            handleStatusChange(event.target.value as ServiceStatus)
          }
          className="h-9 min-w-32 rounded-lg border border-gray-200 bg-white px-3 pr-8 text-xs font-medium text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>

        {isPending && (
          <Loader2 className="absolute right-2 top-2 h-4 w-4 animate-spin text-blue-600" />
        )}
      </div>

      {errorMessage && (
        <p className="max-w-40 text-xs text-red-600">{errorMessage}</p>
      )}
    </div>
  );
}