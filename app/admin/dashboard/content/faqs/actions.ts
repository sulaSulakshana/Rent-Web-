
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/require-admin";
import {
  createFAQ,
  updateFAQ,
} from "@/lib/prisma/faqs";

type FAQActionInput = {
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  isPublished: boolean;
};

function validateFAQData(data: FAQActionInput) {
  const question = data.question?.trim();
  const answer = data.answer?.trim();
  const category = data.category?.trim();

  if (!question || !answer) {
    throw new Error("Question and answer are required.");
  }

  if (question.length > 500) {
    throw new Error("Question cannot exceed 500 characters.");
  }

  if (category && category.length > 120) {
    throw new Error("Category cannot exceed 120 characters.");
  }

  if (
    !Number.isInteger(data.sortOrder) ||
    data.sortOrder < 0
  ) {
    throw new Error("Display order must be a valid positive number.");
  }

  return {
    question,
    answer,
    category: category || null,
    sortOrder: data.sortOrder,
    isPublished: data.isPublished,
  };
}

// CREATE FAQ
export async function createFAQAction(data: FAQActionInput) {
  await requireAdmin();

  const validatedData = validateFAQData(data);

  await createFAQ(validatedData);

  revalidatePath("/admin/dashboard/content/faqs");

  return {
    success: true,
    message: "FAQ created successfully.",
  };
}

// UPDATE FAQ
export async function updateFAQAction(
  id: string,
  data: FAQActionInput
) {
  await requireAdmin();

  if (!id) {
    throw new Error("FAQ ID is required.");
  }

  const validatedData = validateFAQData(data);

  await updateFAQ(id, validatedData);

  revalidatePath("/admin/dashboard/content/faqs");

  return {
    success: true,
    message: "FAQ updated successfully.",
  };
}

export async function deleteFAQAction(id: string) {
  await requireAdmin();

  if (!id) {
    throw new Error("FAQ ID is required.");
  }

  const { deleteFAQ } = await import("@/lib/prisma/faqs");

  await deleteFAQ(id);

  revalidatePath("/admin/dashboard/content/faqs");

  return {
    success: true,
    message: "FAQ deleted successfully.",
  };
}

export async function toggleFAQStatusAction(
  id: string,
  isPublished: boolean
) {
  await requireAdmin();

  if (!id) {
    throw new Error("FAQ ID is required.");
  }

  const { updateFAQ } = await import("@/lib/prisma/faqs");

  await updateFAQ(id, { isPublished });

  revalidatePath("/admin/dashboard/content/faqs");

  return {
    success: true,
    message: isPublished
      ? "FAQ published successfully."
      : "FAQ unpublished successfully.",
  };
}
