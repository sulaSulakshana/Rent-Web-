
"use client";

import { useState } from "react";
import { changeInquiryStatus } from "./actions";
import type { InquiryStatus } from "@/generated/prisma/client";

type InquiryStatusFormProps = {
  id: string;
  status: InquiryStatus;
  adminNotes: string | null;
};

export default function InquiryStatusForm({
  id,
  status,
  adminNotes,
}: InquiryStatusFormProps) {
  const [selectedStatus, setSelectedStatus] = useState(status);
  const statusClasses: Record<InquiryStatus, string> = {
    NEW: "border-blue-300 bg-blue-50 text-blue-700",
    IN_PROGRESS: "border-amber-300 bg-amber-50 text-amber-700",
    RESPONDED: "border-green-300 bg-green-50 text-green-700",
    CLOSED: "border-slate-300 bg-slate-100 text-slate-700",
  };

  return (
    <form
      action={changeInquiryStatus}
      className="space-y-5"
    >
      <input type="hidden" name="id" value={id} />

      <div>
        <label
          htmlFor="status"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Inquiry Status
        </label>

        <select
          id="status"
          name="status"
          value={selectedStatus}
          onChange={(event) =>
            setSelectedStatus(event.target.value as InquiryStatus)
          }
          required
          className={`w-full rounded-lg border px-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-100 ${statusClasses[selectedStatus]}`}
        >
          <option value="NEW">New</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESPONDED">Responded</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="adminNotes"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Admin Notes
        </label>

        <textarea
          id="adminNotes"
          name="adminNotes"
          defaultValue={adminNotes ?? ""}
          rows={4}
          placeholder="Write internal notes about this inquiry..."
          className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
      >
        Update Inquiry
      </button>
    </form>
  );
}
