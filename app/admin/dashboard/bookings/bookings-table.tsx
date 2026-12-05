
import type { BookingStatus } from "@/generated/prisma/client";

type BookingRow = {
  id: string;
  bookingNumber: string;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string;
  startDateTime: Date;
  status: BookingStatus;
  createdAt: Date;
  items: {
    id: string;
    serviceName: string;
    quantity: number;
  }[];
};

type BookingsTableProps = {
  bookings: BookingRow[];
};

function getStatusStyle(status: BookingStatus) {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-800";

    case "CONFIRMED":
      return "bg-green-100 text-green-800";

    case "REJECTED":
      return "bg-red-100 text-red-800";

    case "CANCELLED":
      return "bg-gray-100 text-gray-700";

    case "COMPLETED":
      return "bg-blue-100 text-blue-800";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function BookingsTable({
  bookings,
}: BookingsTableProps) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-6 py-12 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          No bookings found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Customer booking requests will appear here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-3 md:hidden">
        {bookings.map((booking) => (
          <article
            key={booking.id}
            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Booking Number</p>
                <p className="mt-1 break-all font-semibold text-gray-900">
                  {booking.bookingNumber}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(
                  booking.status
                )}`}
              >
                {booking.status}
              </span>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-3">
              <p className="font-medium text-gray-900">{booking.customerName}</p>
              <p className="mt-1 break-all text-xs text-gray-500">
                {booking.customerPhone}
              </p>
              {booking.customerEmail && (
                <p className="mt-1 break-all text-xs text-gray-500">
                  {booking.customerEmail}
                </p>
              )}
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <dt className="text-[11px] text-gray-500">Booking Date</dt>
                <dd className="mt-1 text-sm text-gray-700">
                  {new Date(booking.startDateTime).toLocaleString("en-LK", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-gray-500">Created</dt>
                <dd className="mt-1 text-sm text-gray-700">
                  {new Date(booking.createdAt).toLocaleDateString("en-LK", {
                    dateStyle: "medium",
                  })}
                </dd>
              </div>
            </dl>

            {booking.items.length > 0 && (
              <div className="mt-3 border-t border-gray-100 pt-3">
                <p className="text-[11px] text-gray-500">Services</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {booking.items.map((item) => (
                    <span
                      key={item.id}
                      className="rounded-md bg-gray-50 px-2 py-1 text-xs text-gray-700"
                    >
                      {item.serviceName} × {item.quantity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <a
              href={`/admin/dashboard/bookings/${booking.id}`}
              className="mt-4 flex w-full items-center justify-center rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white"
            >
              View Details
            </a>
          </article>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] table-fixed text-left text-xs">
          <colgroup>
            <col className="w-[14%]" />
            <col className="w-[17%]" />
            <col className="w-[22%]" />
            <col className="w-[15%]" />
            <col className="w-[12%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
          </colgroup>
          <thead className="bg-gray-50 text-[10px] uppercase text-gray-500">
            <tr>
              <th className="px-2 py-3 font-semibold">
                Booking Number
              </th>

              <th className="px-2 py-3 font-semibold">
                Customer
              </th>

              <th className="px-2 py-3 font-semibold">
                Services
              </th>

              <th className="px-2 py-3 font-semibold">
                Booking Date
              </th>

              <th className="px-2 py-3 font-semibold">
                Status
              </th>

              <th className="px-2 py-3 font-semibold">
                Created
              </th>

              <th className="px-2 py-3 font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="transition-colors hover:bg-gray-50"
              >
                <td className="break-all px-2 py-3 font-semibold text-gray-900">
                  {booking.bookingNumber}
                </td>

                <td className="break-words px-2 py-3">
                  <p className="font-medium text-gray-900">
                    {booking.customerName}
                  </p>

                  <p className="mt-1 break-all text-xs text-gray-500">
                    {booking.customerPhone}
                  </p>

                  {booking.customerEmail && (
                    <p className="mt-1 break-all text-xs text-gray-500">
                      {booking.customerEmail}
                    </p>
                  )}
                </td>

                <td className="px-2 py-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {booking.items.map((item) => (
                      <p
                        key={item.id}
                        className="break-words text-gray-700"
                      >
                        {item.serviceName} × {item.quantity}
                      </p>
                    ))}
                  </div>
                </td>

                <td className="break-words px-2 py-3 text-gray-600">
                  {new Date(booking.startDateTime).toLocaleString(
                    "en-LK",
                    {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }
                  )}
                </td>

                <td className="px-2 py-3">
                  <span
                    className={`inline-flex rounded-full px-1.5 py-1 text-[10px] font-semibold ${getStatusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td className="break-words px-2 py-3 text-gray-500">
                  {new Date(booking.createdAt).toLocaleDateString(
                    "en-LK",
                    {
                      dateStyle: "medium",
                    }
                  )}
                </td>

                <td className="px-2 py-3">
                  <a
                    href={`/admin/dashboard/bookings/${booking.id}`}
                    className="inline-flex max-w-full items-center justify-center rounded-lg bg-blue-600 px-1.5 py-1.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
                  >
                    View Details
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
}
