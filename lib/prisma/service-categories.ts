
import { prisma } from "@/lib/prisma/client";

// ==========================================
// TYPES
// ==========================================

export type ServiceCategoryInput = {
  name: string;
  slug: string;
  description?: string | null;
  imageUrl?: string | null;
  sortOrder?: number;
  isActive?: boolean;
};

// ==========================================
// 1. GET ALL CATEGORIES
// ==========================================

export async function getAllServiceCategories() {
  try {
    return await prisma.serviceCategory.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "asc" },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    throw new Error("Unable to load service categories.");
  }
}

// ==========================================
// 2. GET CATEGORY BY ID
// ==========================================

export async function getServiceCategoryById(id: string) {
  try {
    return await prisma.serviceCategory.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to fetch category:", error);
    throw new Error("Unable to load service category.");
  }
}

// ==========================================
// 3. CREATE CATEGORY
// ==========================================

export async function createServiceCategory(
  data: ServiceCategoryInput
) {
  try {
    return await prisma.serviceCategory.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description ?? null,
        imageUrl: data.imageUrl ?? null,
        sortOrder: data.sortOrder ?? 0,
        isActive: data.isActive ?? true,
      },
    });
  } catch (error) {
    console.error("Failed to create category:", error);
    throw new Error(
      "Unable to create category. Check whether the slug already exists."
    );
  }
}

// ==========================================
// 4. UPDATE CATEGORY
// ==========================================

export async function updateServiceCategory(
  id: string,
  data: Partial<ServiceCategoryInput>
) {
  try {
    return await prisma.serviceCategory.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("Failed to update category:", error);
    throw new Error("Unable to update service category.");
  }
}

// ==========================================
// 5. DELETE CATEGORY
// ==========================================

export async function deleteServiceCategory(id: string) {
  try {
    return await prisma.$transaction(async (transaction) => {
      await transaction.service.deleteMany({
        where: { categoryId: id },
      });

      return transaction.serviceCategory.delete({
        where: { id },
      });
    });
  } catch (error) {
    console.error("Failed to delete category:", error);
    throw new Error("Unable to delete service category.");
  }
}

// ==========================================
// 6. SEARCH CATEGORIES
// ==========================================

export async function searchServiceCategories(
  searchTerm: string
) {
  try {
    const search = searchTerm.trim();

    if (!search) {
      return await getAllServiceCategories();
    }

    return await prisma.serviceCategory.findMany({
      where: {
        OR: [
          {
            name: {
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
        ],
      },
      orderBy: {
        sortOrder: "asc",
      },
    });
  } catch (error) {
    console.error("Failed to search categories:", error);
    throw new Error("Unable to search service categories.");
  }
}

// ==========================================
// 7. CHANGE CATEGORY STATUS
// ==========================================

export async function updateServiceCategoryStatus(
  id: string,
  isActive: boolean
) {
  try {
    return await prisma.serviceCategory.update({
      where: { id },
      data: {
        isActive,
      },
    });
  } catch (error) {
    console.error("Failed to update category status:", error);
    throw new Error("Unable to update category status.");
  }
}
