
import { prisma } from "@/lib/prisma/client";

export type FAQInput = {
  question: string;
  answer: string;
  category?: string | null;
  isPublished?: boolean;
  sortOrder?: number;
};

// Get all FAQs
export async function getAllFAQs() {
  try {
    return await prisma.fAQ.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch FAQs:", error);
    throw new Error("Unable to load FAQs.");
  }
}

// Get published FAQs
export async function getPublishedFAQs() {
  try {
    return await prisma.fAQ.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch published FAQs:", error);
    throw new Error("Unable to load published FAQs.");
  }
}

// Get FAQ by ID
export async function getFAQById(id: string) {
  try {
    return await prisma.fAQ.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to fetch FAQ:", error);
    throw new Error("Unable to load FAQ.");
  }
}

// Create FAQ
export async function createFAQ(data: FAQInput) {
  try {
    return await prisma.fAQ.create({
      data,
    });
  } catch (error) {
    console.error("Failed to create FAQ:", error);
    throw new Error("Unable to create FAQ.");
  }
}

// Update FAQ
export async function updateFAQ(
  id: string,
  data: Partial<FAQInput>
) {
  try {
    return await prisma.fAQ.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("Failed to update FAQ:", error);
    throw new Error("Unable to update FAQ.");
  }
}

// Delete FAQ
export async function deleteFAQ(id: string) {
  try {
    return await prisma.fAQ.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete FAQ:", error);
    throw new Error("Unable to delete FAQ.");
  }
}

// Search FAQs
export async function searchFAQs(search: string) {
  try {
    return await prisma.fAQ.findMany({
      where: {
        OR: [
          {
            question: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            answer: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            category: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to search FAQs:", error);
    throw new Error("Unable to search FAQs.");
  }
}
