
import {
  getAllBookings,
  getBookingStatusCounts,
} from "@/lib/prisma/bookings";

import BookingsTable from "./bookings-table";

export const instant = false;

export default async function BookingsPage() {
  const [bookings, statusCounts] = await Promise.all([
    getAllBookings(),
    getBookingStatusCounts(),
  ]);


  const getCount = (status: string) =>
    statusCounts.find((item) => item.status === status)?._count.id ?? 0;

  const totalBookings = bookings.length;
  const pendingBookings = getCount("PENDING");
  const confirmedBookings = getCount("CONFIRMED");
  const rejectedBookings = getCount("REJECTED");
  const completedBookings = getCount("COMPLETED");
  const cancelledBookings = getCount("CANCELLED");

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Booking Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View and manage customer rental booking requests.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Total Bookings
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {totalBookings}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Pending
          </p>
          <p className="mt-2 text-3xl font-bold text-yellow-600">
            {pendingBookings}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Confirmed
          </p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {confirmedBookings}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Rejected
          </p>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {rejectedBookings}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Completed
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-600">
            {completedBookings}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
  <p className="text-sm font-medium text-gray-500">Cancelled</p>
  <p className="mt-2 text-3xl font-bold text-gray-600">
    {cancelledBookings}
  </p>
</div>
      </div>

      {/* Bookings Table */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            All Bookings
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Review customer requests and manage booking statuses.
          </p>
        </div>
          <BookingsTable bookings={bookings} />
      </div>
    </div>
  );
}
