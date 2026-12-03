"use client";

import { useActionState } from "react";
import { updatePageStatusAction } from "./actions";
import { pageStatusStyles, type PageStatus } from "../page-status";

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
          className={`rounded-lg border px-3 py-2 text-sm font-medium ${pageStatusStyles[currentStatus]}`}
        >
          <option
            value="DRAFT"
            className="bg-amber-50 text-amber-800"
          >
            Draft
          </option>
          <option
            value="PUBLISHED"
            className="bg-green-50 text-green-800"
          >
            Published
          </option>
          <option
            value="ARCHIVED"
            className="bg-slate-100 text-slate-700"
          >
            Archived
          </option>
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