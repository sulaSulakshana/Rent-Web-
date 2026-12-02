
import { connection } from "next/server";
import { requireAdmin } from "@/lib/admin/require-admin";
import { prisma } from "@/lib/prisma/client";
import ReportExportButton from "../report-export-button";
import { CalendarDays, MessageSquareText } from "lucide-react";

export const instant = false;

export default async function ReportsPage() {
  await connection();
  await requireAdmin();

  const [bookings, inquiries] = await Promise.all([
    prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const bookingRows = bookings.map((booking) => [
    booking.bookingNumber,
    booking.customerName,
    booking.customerEmail,
    booking.customerPhone,
    booking.status,
    booking.createdAt.toLocaleString("en-GB", {
      timeZone: "Asia/Colombo",
    }),
  ]);

  const inquiryRows = inquiries.map((inquiry) => [
    inquiry.name,
    inquiry.email,
    inquiry.phone,
    inquiry.subject,
    inquiry.inquiryType,
    inquiry.status,
    inquiry.message,
    inquiry.createdAt.toLocaleString("en-GB", {
      timeZone: "Asia/Colombo",
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Reports &amp; Exports
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Download booking and inquiry reports as PDF files.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <CalendarDays className="h-10 w-10 text-blue-600" strokeWidth={2} />
          <h2 className="mt-5 text-lg font-bold text-gray-900">Booking Report</h2>
          <p className="mt-2 text-sm text-gray-500">{bookings.length} bookings</p>
          <div className="mt-5">
            <ReportExportButton
              filename="rent-lk-bookings.pdf"
              title="Booking Report"
              label="Download Booking PDF"
              headers={[
                "Booking Number",
                "Customer Name",
                "Email",
                "Phone",
                "Status",
                "Created At",
              ]}
              rows={bookingRows}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <MessageSquareText className="h-10 w-10 text-blue-600" strokeWidth={2} />
          <h2 className="mt-5 text-lg font-bold text-gray-900">Inquiry Report</h2>
          <p className="mt-2 text-sm text-gray-500">{inquiries.length} inquiries</p>
          <div className="mt-5">
            <ReportExportButton
              filename="rent-lk-inquiries.pdf"
              title="Inquiry Report"
              label="Download Inquiry PDF"
              headers={[
                "Customer Name",
                "Email",
                "Phone",
                "Subject",
                "Inquiry Type",
                "Status",
                "Message",
                "Created At",
              ]}
              rows={inquiryRows}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
