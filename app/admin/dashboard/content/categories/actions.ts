
"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";

import {
  createServiceCategory,
  updateServiceCategory,
  deleteServiceCategory,
  updateServiceCategoryStatus,
  type ServiceCategoryInput,
} from "@/lib/prisma/service-categories";

// ==========================================
// COMMON
// ==========================================

const categoriesPath =
  "/admin/dashboard/content/categories";

function refreshCategories() {
  revalidatePath(categoriesPath);
  revalidatePath("/admin/dashboard");
}

// ==========================================
// 1. CREATE CATEGORY
// ==========================================

export async function createCategoryAction(
  data: ServiceCategoryInput
) {
  await requireAdmin();

  try {
    const name = data.name.trim();
    const slug = data.slug.trim().toLowerCase();

    if (!name || !slug) {
      return {
        success: false,
        message: "Category name and slug are required.",
      };
    }

    await createServiceCategory({
      ...data,
      name,
      slug,
    });

    refreshCategories();

    return {
      success: true,
      message: "Category created successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create category.",
    };
  }
}

// ==========================================
// 2. UPDATE CATEGORY
// ==========================================

export async function updateCategoryAction(
  id: string,
  data: Partial<ServiceCategoryInput>
) {
  await requireAdmin();

  try {
    if (!id) {
      return {
        success: false,
        message: "Category ID is required.",
      };
    }

    await updateServiceCategory(id, {
      ...data,
      name: data.name?.trim(),
      slug: data.slug?.trim().toLowerCase(),
    });

    refreshCategories();

    return {
      success: true,
      message: "Category updated successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Failed to update category.",
    };
  }
}

// ==========================================
// 3. DELETE CATEGORY
// ==========================================

export async function deleteCategoryAction(id: string) {
  await requireAdmin();

  try {
    if (!id) {
      return {
        success: false,
        message: "Category ID is required.",
      };
    }

    await deleteServiceCategory(id);

    refreshCategories();
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/services/[slug]", "page");
    revalidatePath("/admin/dashboard/content/services");

    return {
      success: true,
      message: "Category deleted successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Unable to delete category and its services.",
    };
  }
}

// ==========================================
// 4. CHANGE CATEGORY STATUS
// ==========================================

export async function changeCategoryStatusAction(
  id: string,
  isActive: boolean
) {
  await requireAdmin();

  try {
    if (!id) {
      return {
        success: false,
        message: "Category ID is required.",
      };
    }

    await updateServiceCategoryStatus(id, isActive);

    refreshCategories();

    return {
      success: true,
      message: "Category status updated successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Failed to update category status.",
    };
  }
}
