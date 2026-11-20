
"use client";

import { Download } from "lucide-react";
import { downloadPdf } from "@/lib/utils/pdf";

type PdfValue = string | number | boolean | null | undefined;

type ReportExportButtonProps = {
  filename: string;
  title: string;
  headers: string[];
  rows: PdfValue[][];
  label?: string;
};

export default function ReportExportButton({
  filename,
  title,
  headers,
  rows,
  label = "Download PDF",
}: ReportExportButtonProps) {
  return (
    <button
      type="button"
      onClick={() =>
        downloadPdf({
          filename,
          title,
          headers,
          rows,
        })
      }
      disabled={rows.length === 0}
      className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Download className="h-4 w-4" />
      {label}
    </button>
  );
}
