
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
          defaultValue={status}
          required
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
