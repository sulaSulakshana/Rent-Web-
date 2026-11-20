
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/require-admin";
import { updatePageSection } from "@/lib/prisma/page-sections";
import { updatePage } from "@/lib/prisma/pages";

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
export async function updatePageStatusAction(
  pageId: string,
  _previousState: {
    success: boolean;
    message: string;
  },
  formData: FormData
) {
  try {
    await requireAdmin();

    const status = String(formData.get("status") || "");

    if (!["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status)) {
      return {
        success: false,
        message: "Invalid publishing status.",
      };
    }

    await updatePage(pageId, {
      status: status as "DRAFT" | "PUBLISHED" | "ARCHIVED",
    });

    revalidatePath("/admin/dashboard/content/pages");
    revalidatePath(`/admin/dashboard/content/pages/${pageId}`);

    return {
      success: true,
      message: "Page status updated successfully!",
    };
  } catch (error) {
    console.error("Update page status error:", error);

    return {
      success: false,
      message: "Unable to update page status.",
    };
  }
}