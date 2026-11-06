
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/require-admin";
import {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "@/lib/prisma/testimonials";

type TestimonialActionInput = {
  customerName: string;
  customerRole: string;
  companyName: string;
  message: string;
  rating: number;
  photoUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
};

function validateTestimonialData(data: TestimonialActionInput) {
  const customerName = data.customerName?.trim();
  const customerRole = data.customerRole?.trim();
  const companyName = data.companyName?.trim();
  const message = data.message?.trim();
  const photoUrl = data.photoUrl?.trim();

  if (!customerName || !message) {
    throw new Error("Customer name and message are required.");
  }

  if (customerName.length > 150) {
    throw new Error("Customer name cannot exceed 150 characters.");
  }

  if (customerRole && customerRole.length > 150) {
    throw new Error("Customer role cannot exceed 150 characters.");
  }

  if (companyName && companyName.length > 150) {
    throw new Error("Company name cannot exceed 150 characters.");
  }

  if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) {
    throw new Error("Rating must be between 1 and 5.");
  }

  if (!Number.isInteger(data.sortOrder) || data.sortOrder < 0) {
    throw new Error("Display order must be a valid positive number.");
  }

  if (photoUrl) {
    try {
      const parsedUrl = new URL(photoUrl);

      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        throw new Error();
      }
    } catch {
      throw new Error("Please enter a valid photo URL.");
    }
  }

  return {
    customerName,
    customerRole: customerRole || null,
    companyName: companyName || null,
    message,
    rating: data.rating,
    photoUrl: photoUrl || null,
    isPublished: data.isPublished,
    isFeatured: data.isFeatured,
    sortOrder: data.sortOrder,
  };
}

// CREATE
export async function createTestimonialAction(
  data: TestimonialActionInput
) {
  await requireAdmin();

  const validatedData = validateTestimonialData(data);

  await createTestimonial(validatedData);

  revalidatePath("/admin/dashboard/content/testimonials");

  return {
    success: true,
    message: "Testimonial created successfully.",
  };
}

// UPDATE
export async function updateTestimonialAction(
  id: string,
  data: TestimonialActionInput
) {
  await requireAdmin();

  if (!id) {
    throw new Error("Testimonial ID is required.");
  }

  const validatedData = validateTestimonialData(data);

  await updateTestimonial(id, validatedData);

  revalidatePath("/admin/dashboard/content/testimonials");

  return {
    success: true,
    message: "Testimonial updated successfully.",
  };
}

// DELETE
export async function deleteTestimonialAction(id: string) {
  await requireAdmin();

  if (!id) {
    throw new Error("Testimonial ID is required.");
  }

  await deleteTestimonial(id);

  revalidatePath("/admin/dashboard/content/testimonials");

  return {
    success: true,
    message: "Testimonial deleted successfully.",
  };
}

// PUBLISH / UNPUBLISH
export async function toggleTestimonialStatusAction(
  id: string,
  isPublished: boolean
) {
  await requireAdmin();

  if (!id) {
    throw new Error("Testimonial ID is required.");
  }

  await updateTestimonial(id, { isPublished });

  revalidatePath("/admin/dashboard/content/testimonials");

  return {
    success: true,
    message: isPublished
      ? "Testimonial published successfully."
      : "Testimonial unpublished successfully.",
  };
}

// FEATURE / UNFEATURE
export async function toggleTestimonialFeaturedAction(
  id: string,
  isFeatured: boolean
) {
  await requireAdmin();

  if (!id) {
    throw new Error("Testimonial ID is required.");
  }

  await updateTestimonial(id, { isFeatured });

  revalidatePath("/admin/dashboard/content/testimonials");

  return {
    success: true,
    message: isFeatured
      ? "Testimonial featured successfully."
      : "Testimonial removed from featured.",
  };
}
