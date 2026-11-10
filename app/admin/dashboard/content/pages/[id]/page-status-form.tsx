"use client";

import { useActionState } from "react";
import { updatePageStatusAction } from "./actions";

type PageStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

type Props = {
  pageId: string;
  currentStatus: PageStatus;
};

const initialState = {
  success: false,
  message: "",
};

export default function PageStatusForm({
  pageId,
  currentStatus,
}: Props) {
  const [state, formAction, isPending] = useActionState(
    updatePageStatusAction.bind(null, pageId),
    initialState
  );

  return (
    <form action={formAction} className="mt-5 border-t pt-5">
      <label
        htmlFor="status"
        className="block text-sm font-medium text-gray-700"
      >
        Change Publishing Status
      </label>

      <div className="mt-2 flex flex-wrap gap-3">
        <select
          id="status"
          name="status"
          defaultValue={currentStatus}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Status"}
        </button>
      </div>

      {state.message && (
        <p
          className={`mt-3 text-sm ${
            state.success ? "text-green-600" : "text-red-600"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}