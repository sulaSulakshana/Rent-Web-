"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/admin/require-admin";
import {
  deleteInquiry,
  updateInquiryStatus,
} from "@/lib/prisma/inquiries";
import type { InquiryStatus } from "@/generated/prisma/client";

const allowedStatuses: InquiryStatus[] = [
  "NEW",
  "IN_PROGRESS",
  "RESPONDED",
  "CLOSED",
];

export async function changeInquiryStatus(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const adminNotes = String(formData.get("adminNotes") ?? "");

  if (!id) {
    throw new Error("Inquiry ID is required.");
  }

  if (!allowedStatuses.includes(status as InquiryStatus)) {
    throw new Error("Invalid inquiry status.");
  }

  await updateInquiryStatus(
    id,
    status as InquiryStatus,
    adminNotes.trim() || null
  );

  revalidatePath("/admin/dashboard/inquiries");
  revalidatePath(`/admin/dashboard/inquiries/${id}`);
}

export async function deleteInquiryAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");

  if (!id) {
    throw new Error("Inquiry ID is required.");
  }

  await deleteInquiry(id);

  revalidatePath("/admin/dashboard/inquiries");
  revalidatePath("/admin/dashboard");

  redirect("/admin/dashboard/inquiries");
}