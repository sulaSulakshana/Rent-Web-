
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

type PdfValue = string | number | boolean | null | undefined;

type PdfReportOptions = {
  filename: string;
  title: string;
  headers: string[];
  rows: PdfValue[][];
};

export function downloadPdf({
  filename,
  title,
  headers,
  rows,
}: PdfReportOptions) {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const generatedDate = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Colombo",
  });

  // Report Heading
  doc.setFontSize(22);
  doc.setTextColor(30, 64, 175);
  doc.text("Rent.lk", 14, 18);

  doc.setFontSize(15);
  doc.setTextColor(40, 40, 40);
  doc.text(title, 14, 29);

  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated: ${generatedDate}`, 14, 36);
  doc.text(`Total Records: ${rows.length}`, 14, 42);

  // Report Table
  autoTable(doc, {
    startY: 49,
    head: [headers],
    body: rows.map((row) =>
      row.map((value) => String(value ?? ""))
    ),
    theme: "grid",
    styles: {
      fontSize: 8,
      cellPadding: 3,
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: [30, 64, 175],
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
    margin: {
      top: 15,
      right: 14,
      bottom: 18,
      left: 14,
    },
    didDrawPage: (data) => {
      const pageCount = doc.getNumberOfPages();

      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);

      doc.text(
        `Rent.lk - Page ${data.pageNumber} of ${pageCount}`,
        doc.internal.pageSize.getWidth() - 14,
        doc.internal.pageSize.getHeight() - 8,
        { align: "right" }
      );
    },
  });

  doc.save(filename);
}
