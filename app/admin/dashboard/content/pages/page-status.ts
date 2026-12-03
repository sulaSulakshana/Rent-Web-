export type PageStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export const pageStatusStyles: Record<PageStatus, string> = {
  DRAFT: "border-amber-200 bg-amber-50 text-amber-800",
  PUBLISHED: "border-green-200 bg-green-50 text-green-800",
  ARCHIVED: "border-slate-200 bg-slate-100 text-slate-700",
};
