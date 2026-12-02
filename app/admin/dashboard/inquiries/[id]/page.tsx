import { notFound } from "next/navigation";

import { requireAdmin } from "@/lib/admin/require-admin";
import { getInquiryById } from "@/lib/prisma/inquiries";

import InquiryStatusForm from "../inquiry-status-form";
import DeleteInquiryButton from "../delete-inquiry-button";

export const instant = false;

type InquiryDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function InquiryDetailsPage({
  params,
}: InquiryDetailsPageProps) {
  await requireAdmin();

  const { id } = await params;
  const inquiry = await getInquiryById(id);

  if (!inquiry) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Inquiry Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and manage customer inquiry information.
          </p>
        </div>

        <DeleteInquiryButton
          id={inquiry.id}
          customerName={inquiry.name}
        />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Customer Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2">
          <DetailItem label="Customer Name" value={inquiry.name} />
          <DetailItem label="Email" value={inquiry.email} />
          <DetailItem label="Phone" value={inquiry.phone} />
          <DetailItem label="Subject" value={inquiry.subject} />
          <DetailItem label="Inquiry Type" value={inquiry.inquiryType} />
          <InquiryStatusDetail status={inquiry.status} />
          <DetailItem label="Service Name" value={inquiry.serviceName} />
          <DetailItem label="Source Page" value={inquiry.sourcePage} />

          <DetailItem
            label="Created Date"
            value={new Date(inquiry.createdAt).toLocaleString("en-LK")}
          />

          <DetailItem
            label="Last Updated"
            value={new Date(inquiry.updatedAt).toLocaleString("en-LK")}
          />

          <DetailItem
            label="Responded Date"
            value={
              inquiry.respondedAt
                ? new Date(inquiry.respondedAt).toLocaleString("en-LK")
                : null
            }
          />
        </div>

        <div className="border-t border-gray-100 p-5">
          <h3 className="mb-3 font-semibold text-gray-900">
            Customer Message
          </h3>

          <p className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm leading-7 text-gray-700">
            {inquiry.message}
          </p>
        </div>

        <div className="border-t border-gray-100 p-5">
          <h3 className="mb-3 font-semibold text-gray-900">
            Manage Inquiry
          </h3>

          <InquiryStatusForm
            id={inquiry.id}
            status={inquiry.status}
            adminNotes={inquiry.adminNotes}
          />
        </div>
      </div>

      <a
        href="/admin/dashboard/inquiries"
        className="inline-flex items-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        Back to Inquiries
      </a>
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-medium text-gray-900">
        {value || "Not provided"}
      </p>
    </div>
  );
}

function InquiryStatusDetail({
  status,
}: {
  status: string;
}) {
  const statusStyles: Record<string, string> = {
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
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        Status
      </p>
      <span
        className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
          statusStyles[status] ?? "bg-gray-100 text-gray-700 ring-gray-200"
        }`}
      >
        {statusLabels[status] ?? status}
      </span>
    </div>
  );
}