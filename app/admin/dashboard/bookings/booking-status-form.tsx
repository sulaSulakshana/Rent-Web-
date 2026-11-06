
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import type { BookingStatus } from "@/generated/prisma/client";
import { updateBookingStatusAction } from "./actions";

type BookingStatusFormProps = {
  bookingId: string;
  currentStatus: BookingStatus;
  currentAdminNotes: string | null;
};

const statusOptions: Record<BookingStatus, BookingStatus[]> = {
  PENDING: ["CONFIRMED", "REJECTED", "CANCELLED"],
  CONFIRMED: ["COMPLETED", "CANCELLED"],
  REJECTED: [],
  CANCELLED: [],
  COMPLETED: [],
};

export default function BookingStatusForm({
  bookingId,
  currentStatus,
  currentAdminNotes,
}: BookingStatusFormProps) {
  const router = useRouter();

  const [status, setStatus] = useState<BookingStatus>(currentStatus);
  const [adminNotes, setAdminNotes] = useState(currentAdminNotes || "");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const availableStatuses = statusOptions[currentStatus];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (status === currentStatus) {
      setMessage("Please select a different booking status.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateBookingStatusAction({
          id: bookingId,
          status,
          adminNotes,
        });

        setMessage(result.message);
        router.refresh();
      } catch (error) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to update booking."
        );
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Current Status
        </label>

        <div className="rounded-lg bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-800">
          {currentStatus}
        </div>
      </div>

      {availableStatuses.length > 0 ? (
        <div>
          <label
            htmlFor="bookingStatus"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Change Booking Status
          </label>

          <select
            id="bookingStatus"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as BookingStatus)
            }
            disabled={isPending}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value={currentStatus}>
              Keep Current Status ({currentStatus})
            </option>

            {availableStatuses.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
          This booking has reached a final status. No further status changes
          are available.
        </p>
      )}

      <div>
        <label
          htmlFor="adminNotes"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Admin Notes
        </label>

        <textarea
          id="adminNotes"
          value={adminNotes}
          onChange={(event) => setAdminNotes(event.target.value)}
          rows={4}
          maxLength={5000}
          disabled={isPending}
          placeholder="Enter internal notes about this booking..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {message && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800"
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending || availableStatuses.length === 0}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Updating..." : "Update Booking"}
      </button>
    </form>
  );
}
