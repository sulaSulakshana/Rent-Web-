
import { notFound } from "next/navigation";

import { getBookingById } from "@/lib/prisma/bookings";

import BookingStatusForm from "../booking-status-form";

export const instant = false;

type BookingDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookingDetailsPage({
  params,
}: BookingDetailsPageProps) {
  const { id } = await params;

  const booking = await getBookingById(id);

  if (!booking) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Booking Details
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View customer information and manage this booking.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">Booking Number</p>
            <h2 className="mt-1 text-xl font-bold text-gray-900">
              {booking.bookingNumber}
            </h2>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {booking.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            Customer Information
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Customer Name</p>
              <p className="mt-1 font-medium text-gray-900">
                {booking.customerName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="mt-1 font-medium text-gray-900">
                {booking.customerPhone}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="mt-1 font-medium text-gray-900">
                {booking.customerEmail || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="mt-1 font-medium text-gray-900">
                {booking.customerAddress || "Not provided"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            Booking Information
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Booking Date & Time</p>
              <p className="mt-1 font-medium text-gray-900">
                {new Date(booking.startDateTime).toLocaleString("en-LK", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">End Date & Time</p>
              <p className="mt-1 font-medium text-gray-900">
                {booking.endDateTime
                  ? new Date(booking.endDateTime).toLocaleString("en-LK", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })
                  : "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Created At</p>
              <p className="mt-1 font-medium text-gray-900">
                {new Date(booking.createdAt).toLocaleString("en-LK")}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Source Page</p>
              <p className="mt-1 font-medium text-gray-900">
                {booking.sourcePage || "Not provided"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-semibold text-gray-900">
          Requested Services
        </h2>

        <div className="space-y-3">
          {booking.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 p-4"
            >
              <div>
                <p className="font-semibold text-gray-900">
                  {item.serviceName}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>

                {item.notes && (
                  <p className="mt-1 text-sm text-gray-500">
                    Notes: {item.notes}
                  </p>
                )}
              </div>

              <p className="text-sm font-medium text-gray-700">
                {item.priceLabel || "Price not specified"}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Customer Message
        </h2>

        <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
          {booking.message || "No message provided."}
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Manage Booking
        </h2>

        <BookingStatusForm
          bookingId={booking.id}
          currentStatus={booking.status}
          currentAdminNotes={booking.adminNotes}
        />
      </div>
    </div>
  );
}
