
import { prisma } from "@/lib/prisma/client";

type PageSectionInput = {
  pageId: string;
  sectionKey: string;
  title?: string | null;
  subtitle?: string | null;
  body?: string | null;
  imageUrl?: string | null;
  buttonText?: string | null;
  buttonUrl?: string | null;
  sortOrder?: number;
  isVisible?: boolean;
};

/**
 * Get all page sections.
 */
export async function getAllPageSections() {
  try {
    return await prisma.pageSection.findMany({
      orderBy: {
        sortOrder: "asc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch page sections:", error);
    throw new Error("Unable to load page sections.");
  }
}

/**
 * Get sections by page ID.
 */
export async function getPageSectionsByPageId(pageId: string) {
  try {
    return await prisma.pageSection.findMany({
      where: { pageId },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch page sections:", error);
    throw new Error("Unable to load page sections.");
  }
}

/**
 * Get a section by ID.
 */
export async function getPageSectionById(id: string) {
  try {
    return await prisma.pageSection.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to fetch page section:", error);
    throw new Error("Unable to load page section.");
  }
}

/**
 * Create a new page section.
 */
export async function createPageSection(data: PageSectionInput) {
  try {
    return await prisma.pageSection.create({
      data,
    });
  } catch (error) {
    console.error("Failed to create page section:", error);
    throw new Error("Unable to create page section.");
  }
}

/**
 * Update an existing page section.
 */
export async function updatePageSection(
  id: string,
  data: Partial<Omit<PageSectionInput, "pageId">>
) {
  try {
    return await prisma.pageSection.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("Failed to update page section:", error);
    throw new Error("Unable to update page section.");
  }
}

/**
 * Delete a page section.
 */
export async function deletePageSection(id: string) {
  try {
    return await prisma.pageSection.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete page section:", error);
    throw new Error("Unable to delete page section.");
  }
}
