import { prisma } from "@/lib/prisma/client";

// ==========================================
// CONTENT STATUS TYPE
// ==========================================

type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

// ==========================================
// GALLERY ITEM INPUT TYPE
// ==========================================

export type GalleryItemInput = {
  title: string;
  slug: string;
  description?: string | null;
  imageUrl: string;
  altText?: string | null;
  category?: string | null;
  status?: ContentStatus;
  isFeatured?: boolean;
  sortOrder?: number;
};

// ==========================================
// 1. GET ALL GALLERY ITEMS
// ==========================================

export async function getAllGalleryItems() {
  try {
    return await prisma.galleryItem.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch gallery items:", error);
    throw new Error("Unable to load gallery items.");
  }
}

// ==========================================
// 2. GET GALLERY ITEM BY ID
// ==========================================

export async function getGalleryItemById(id: string) {
  try {
    return await prisma.galleryItem.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to fetch gallery item:", error);
    throw new Error("Unable to load gallery item.");
  }
}

// ==========================================
// 3. CREATE GALLERY ITEM
// ==========================================

export async function createGalleryItem(data: GalleryItemInput) {
  try {
    return await prisma.galleryItem.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description ?? null,
        imageUrl: data.imageUrl,
        altText: data.altText ?? null,
        category: data.category ?? null,
        status: data.status ?? "DRAFT",
        isFeatured: data.isFeatured ?? false,
        sortOrder: data.sortOrder ?? 0,
      },
    });
  } catch (error) {
    console.error("Failed to create gallery item:", error);
    throw new Error(
      "Unable to create gallery item. Check whether the slug already exists."
    );
  }
}

// ==========================================
// 4. UPDATE GALLERY ITEM
// ==========================================

export async function updateGalleryItem(
  id: string,
  data: Partial<GalleryItemInput>
) {
  try {
    return await prisma.galleryItem.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("Failed to update gallery item:", error);
    throw new Error("Unable to update gallery item.");
  }
}

// ==========================================
// 5. DELETE GALLERY ITEM
// ==========================================

export async function deleteGalleryItem(id: string) {
  try {
    return await prisma.galleryItem.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete gallery item:", error);
    throw new Error("Unable to delete gallery item.");
  }
}

// ==========================================
// 6. SEARCH GALLERY ITEMS
// ==========================================

export async function searchGalleryItems(searchTerm: string) {
  try {
    const search = searchTerm.trim();

    if (!search) {
      return await getAllGalleryItems();
    }

    return await prisma.galleryItem.findMany({
      where: {
        OR: [
          {
            title: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            slug: {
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
          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to search gallery items:", error);
    throw new Error("Unable to search gallery items.");
  }
}

// ==========================================
// 7. CHANGE GALLERY ITEM STATUS
// ==========================================

export async function updateGalleryItemStatus(
  id: string,
  status: ContentStatus
) {
  try {
    return await prisma.galleryItem.update({
      where: { id },
      data: { status },
    });
  } catch (error) {
    console.error("Failed to update gallery status:", error);
    throw new Error("Unable to update gallery status.");
  }
}
// ==========================================
// 8. GET PUBLISHED GALLERY ITEMS
// ==========================================

export async function getPublishedGalleryItems() {
  try {
    return await prisma.galleryItem.findMany({
      where: {
        status: "PUBLISHED",
      },
      orderBy: [
        { isFeatured: "desc" },
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
      take: 8,
    });
  } catch (error) {
    console.error("Failed to fetch published gallery items:", error);
    throw new Error("Unable to load published gallery items.");
  }
}