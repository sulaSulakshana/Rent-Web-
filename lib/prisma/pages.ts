
import { prisma } from "@/lib/prisma/client";
import type { Prisma } from "@/generated/prisma/client";

type PageInput = {
  title: string;
  slug: string;
  description?: string | null;
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  seoTitle?: string | null;
  seoDescription?: string | null;
};

/**
 * Get all website pages.
 */
export async function getAllPages() {
  try {
    return await prisma.page.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch website pages:", error);
    throw new Error("Unable to load website pages.");
  }
}

/**
 * Get a website page by its slug with sections.
 */
export async function getPageBySlug(slug: string) {
  try {
    return await prisma.page.findUnique({
      where: { slug },
      include: {
        sections: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  } catch (error) {
    console.error(`Failed to fetch page "${slug}":`, error);
    throw new Error("Unable to load the requested page.");
  }
}

/**
 * Get a website page by ID.
 */
export async function getPageById(id: string) {
  try {
    return await prisma.page.findUnique({
      where: { id },
      include: { sections: true },
    });
  } catch (error) {
    console.error("Failed to fetch website page:", error);
    throw new Error("Unable to load website page.");
  }
}

/**
 * Create a website page.
 */
export async function createPage(data: PageInput) {
  try {
    return await prisma.page.create({
      data,
    });
  } catch (error) {
    console.error("Failed to create website page:", error);
    throw new Error("Unable to create website page.");
  }
}

/**
 * Update a website page.
 */
export async function updatePage(
  id: string,
  data: Partial<PageInput>
) {
  try {
    return await prisma.page.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("Failed to update website page:", error);
    throw new Error("Unable to update website page.");
  }
}

/**
 * Delete a website page.
 */
export async function deletePage(id: string) {
  try {
    return await prisma.page.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete website page:", error);
    throw new Error("Unable to delete website page.");
  }
}

/**
 * Search website pages.
 */
export async function searchPages(search: string) {
  try {
    return await prisma.page.findMany({
      where: {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { slug: { contains: search, mode: "insensitive" } },
        ],
      },
      orderBy: { createdAt: "asc" },
    });
  } catch (error) {
    console.error("Failed to search website pages:", error);
    throw new Error("Unable to search website pages.");
  }
}
