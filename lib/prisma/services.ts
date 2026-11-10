
import { prisma } from "@/lib/prisma/client";

// ==========================================
// CONTENT STATUS TYPE
// ==========================================

type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

// ==========================================
// TYPES
// ==========================================

export type ServiceInput = {
  categoryId: string;
  name: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  priceLabel?: string | null;
  status?: ContentStatus;
  isFeatured?: boolean;
  sortOrder?: number;
};

// ==========================================
// 1. GET ALL SERVICES
// ==========================================

export async function getAllServices() {
  try {
    return await prisma.service.findMany({
      include: {
        category: true,
      },
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch services:", error);
    throw new Error("Unable to load services.");
  }
}

// ==========================================
// 2. GET SERVICE BY ID
// ==========================================

export async function getServiceById(id: string) {
  try {
    return await prisma.service.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });
  } catch (error) {
    console.error("Failed to fetch service:", error);
    throw new Error("Unable to load service.");
  }
}

// ==========================================
// 3. CREATE SERVICE
// ==========================================

export async function createService(data: ServiceInput) {
  try {
    return await prisma.service.create({
      data: {
        categoryId: data.categoryId,
        name: data.name,
        slug: data.slug,
        shortDescription: data.shortDescription ?? null,
        description: data.description ?? null,
        imageUrl: data.imageUrl ?? null,
        priceLabel: data.priceLabel ?? null,
        status: data.status ?? "DRAFT",
        isFeatured: data.isFeatured ?? false,
        sortOrder: data.sortOrder ?? 0,
      },
      include: {
        category: true,
      },
    });
  } catch (error) {
    console.error("Failed to create service:", error);
    throw new Error(
      "Unable to create service. Check the category and whether the slug already exists."
    );
  }
}

// ==========================================
// 4. UPDATE SERVICE
// ==========================================

export async function updateService(
  id: string,
  data: Partial<ServiceInput>
) {
  try {
    return await prisma.service.update({
      where: { id },
      data,
      include: {
        category: true,
      },
    });
  } catch (error) {
    console.error("Failed to update service:", error);
    throw new Error("Unable to update service.");
  }
}

// ==========================================
// 5. DELETE SERVICE
// ==========================================

export async function deleteService(id: string) {
  try {
    return await prisma.service.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete service:", error);
    throw new Error("Unable to delete service.");
  }
}

// ==========================================
// 6. SEARCH SERVICES
// ==========================================

export async function searchServices(searchTerm: string) {
  try {
    const search = searchTerm.trim();

    if (!search) {
      return await getAllServices();
    }

    return await prisma.service.findMany({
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
          {
            category: {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
        ],
      },
      include: {
        category: true,
      },
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to search services:", error);
    throw new Error("Unable to search services.");
  }
}

// ==========================================
// 7. CHANGE SERVICE STATUS
// ==========================================

export async function updateServiceStatus(
  id: string,
  status: ContentStatus
) {
  try {
    return await prisma.service.update({
      where: { id },
      data: { status },
    });
  } catch (error) {
    console.error("Failed to update service status:", error);
    throw new Error("Unable to update service status.");
  }
}
// ==========================================
// 8. GET PUBLISHED SERVICES FOR HOME PAGE
// ==========================================

export async function getPublishedServices() {
  try {
    return await prisma.service.findMany({
      where: {
        status: "PUBLISHED",
      },
      include: {
        category: true,
      },
      orderBy: [
        { isFeatured: "desc" },
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
      take: 6,
    });
  } catch (error) {
    console.error("Failed to fetch published services:", error);
    throw new Error("Unable to load published services.");
  }
}
export async function getPublishedServiceBySlug(slug: string) {
  try {
    return await prisma.service.findFirst({
      where: {
        slug,
        status: "PUBLISHED",
      },
      include: {
        category: true,
      },
    });
  } catch (error) {
    console.error("Failed to fetch published service:", error);
    throw new Error("Unable to load service details.");
  }
}