
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/require-admin";
import { updatePageSection } from "@/lib/prisma/page-sections";

export async function updatePageSectionAction(
  id: string,
  pageId: string,
  data: {
    title: string;
    subtitle: string;
    body: string;
    imageUrl: string;
    buttonText: string;
    buttonUrl: string;
    sortOrder: number;
    isVisible: boolean;
  }
) {
  await requireAdmin();

  if (!id || !pageId) {
    throw new Error("Section information is missing.");
  }

  if (
    !Number.isInteger(data.sortOrder) ||
    data.sortOrder < 0
  ) {
    throw new Error("Display order must be a valid positive number.");
  }

  await updatePageSection(id, {
    title: data.title.trim() || null,
    subtitle: data.subtitle.trim() || null,
    body: data.body.trim() || null,
    imageUrl: data.imageUrl.trim() || null,
    buttonText: data.buttonText.trim() || null,
    buttonUrl: data.buttonUrl.trim() || null,
    sortOrder: data.sortOrder,
    isVisible: data.isVisible,
  });

  revalidatePath(`/admin/dashboard/content/pages/${pageId}`);

  return { success: true };
}
