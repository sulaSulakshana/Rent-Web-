
import Link from "next/link";

import {
  getAllInquiries,
  getInquiryStatusCounts,
} from "@/lib/prisma/inquiries";

export const instant = false;

export default async function InquiriesPage() {
  const [inquiries, statusCounts] = await Promise.all([
    getAllInquiries(),
    getInquiryStatusCounts(),
  ]);

  const getCount = (status: string) =>
    statusCounts.find((item) => item.status === status)?._count.id ?? 0;

  const totalInquiries = inquiries.length;
  const newInquiries = getCount("NEW");
  const inProgressInquiries = getCount("IN_PROGRESS");
  const respondedInquiries = getCount("RESPONDED");
  const closedInquiries = getCount("CLOSED");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Inquiry Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View and manage customer inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Total Inquiries" count={totalInquiries} tone="total" />
        <StatCard title="New" count={newInquiries} tone="new" />
        <StatCard title="In Progress" count={inProgressInquiries} tone="progress" />
        <StatCard title="Responded" count={respondedInquiries} tone="responded" />
        <StatCard title="Closed" count={closedInquiries} tone="closed" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Inquiries
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest customer messages.
          </p>
        </div>

        {inquiries.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <h3 className="font-semibold text-gray-900">
              No inquiries found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Customer inquiries will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-3 p-3 md:hidden">
              {inquiries.map((inquiry) => (
                <article
                  key={inquiry.id}
                  className="rounded-xl border border-gray-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="break-words font-semibold text-gray-900">
                        {inquiry.name}
                      </p>
                      <p className="mt-1 break-all text-xs text-gray-500">
                        {inquiry.email || inquiry.phone || "No contact details"}
                      </p>
                    </div>
                    <InquiryStatusBadge status={inquiry.status} />
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                    <div>
                      <dt className="text-[11px] text-gray-500">Subject</dt>
                      <dd className="mt-1 break-words text-sm text-gray-700">
                        {inquiry.subject || "No subject"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-gray-500">Created</dt>
                      <dd className="mt-1 text-sm text-gray-700">
                        {new Date(inquiry.createdAt).toLocaleDateString("en-LK")}
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href={`/admin/dashboard/inquiries/${inquiry.id}`}
                    className="mt-4 flex w-full items-center justify-center rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white"
                  >
                    View Inquiry
                  </Link>
                </article>
              ))}
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Subject</th>
                  <th className="px-5 py-4 font-semibold">Type</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Created</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {inquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {inquiry.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {inquiry.email || inquiry.phone || "No contact details"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {inquiry.subject || "No subject"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {inquiry.inquiryType}
                    </td>

                    <td className="px-5 py-4">
                      <InquiryStatusBadge status={inquiry.status} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                      {new Date(inquiry.createdAt).toLocaleDateString("en-LK")}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <Link
                        href={`/admin/dashboard/inquiries/${inquiry.id}`}
                        className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  count,
  tone,
}: {
  title: string;
  count: number;
  tone: "total" | "new" | "progress" | "responded" | "closed";
}) {
  const toneClasses = {
    total: "border-gray-200",
    new: "border-blue-200 bg-blue-50/40",
    progress: "border-amber-200 bg-amber-50/40",
    responded: "border-green-200 bg-green-50/40",
    closed: "border-slate-300 bg-slate-50",
  };

  return (
    <div className={`rounded-xl border bg-white p-5 ${toneClasses[tone]}`}>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{count}</p>
    </div>
  );
}

function InquiryStatusBadge({ status }: { status: string }) {
  const statusClasses: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-700 ring-blue-200",
    IN_PROGRESS: "bg-amber-100 text-amber-700 ring-amber-200",
    RESPONDED: "bg-green-100 text-green-700 ring-green-200",
    CLOSED: "bg-slate-200 text-slate-700 ring-slate-300",
  };
  const statusLabels: Record<string, string> = {
    NEW: "New",
    IN_PROGRESS: "In Progress",
    RESPONDED: "Responded",
    CLOSED: "Closed",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusClasses[status] ?? "bg-gray-100 text-gray-700 ring-gray-200"
      }`}
    >
      {statusLabels[status] ?? status}
    </span>
  );
}
