
import { prisma } from "@/lib/prisma/client";

export type TestimonialInput = {
  customerName: string;
  customerRole?: string | null;
  companyName?: string | null;
  message: string;
  rating?: number | null;
  photoUrl?: string | null;
  isPublished?: boolean;
  isFeatured?: boolean;
  sortOrder?: number;
};

// Get all testimonials
export async function getAllTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch testimonials:", error);
    throw new Error("Unable to load testimonials.");
  }
}

// Get published testimonials
export async function getPublishedTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch published testimonials:", error);
    throw new Error("Unable to load published testimonials.");
  }
}

// Get testimonial by ID
export async function getTestimonialById(id: string) {
  try {
    return await prisma.testimonial.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to fetch testimonial:", error);
    throw new Error("Unable to load testimonial.");
  }
}

// Create testimonial
export async function createTestimonial(data: TestimonialInput) {
  try {
    return await prisma.testimonial.create({
      data,
    });
  } catch (error) {
    console.error("Failed to create testimonial:", error);
    throw new Error("Unable to create testimonial.");
  }
}

// Update testimonial
export async function updateTestimonial(
  id: string,
  data: Partial<TestimonialInput>
) {
  try {
    return await prisma.testimonial.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("Failed to update testimonial:", error);
    throw new Error("Unable to update testimonial.");
  }
}

// Delete testimonial
export async function deleteTestimonial(id: string) {
  try {
    return await prisma.testimonial.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete testimonial:", error);
    throw new Error("Unable to delete testimonial.");
  }
}
