
"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { prisma } from "@/lib/prisma/client";

import {
  createBlogCategory,
  updateBlogCategory,
  type BlogCategoryInput,
} from "@/lib/prisma/blog-categories";

const pagePath = "/admin/dashboard/content/blog";

function validateCategoryData(
  data: BlogCategoryInput
): BlogCategoryInput {
  const name = data.name.trim();
  const slug = data.slug.trim().toLowerCase();

  if (!name) {
    throw new Error("Category name is required.");
  }

  if (name.length > 150) {
    throw new Error("Category name is too long.");
  }

  if (!slug) {
    throw new Error("Category slug is required.");
  }

  if (slug.length > 180) {
    throw new Error("Category slug is too long.");
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      "Slug can only contain lowercase letters, numbers and hyphens."
    );
  }

  if (!Number.isInteger(data.sortOrder) || data.sortOrder < 0) {
    throw new Error("Sort order must be a non-negative number.");
  }

  return {
    name,
    slug,
    description: data.description?.trim() || null,
    isActive: data.isActive,
    sortOrder: data.sortOrder,
  };
}

export async function createBlogCategoryAction(
  data: BlogCategoryInput
) {
  await requireAdmin();

  try {
    const validatedData = validateCategoryData(data);

    await createBlogCategory(validatedData);

    revalidatePath(pagePath);

    return {
      success: true,
      message: "Category created successfully.",
    };
  } catch (error) {
    console.error("Create blog category error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create category.",
    };
  }
}

export async function updateBlogCategoryAction(
  id: string,
  data: BlogCategoryInput
) {
  await requireAdmin();

  try {
    if (!id) {
      throw new Error("Category ID is required.");
    }

    const validatedData = validateCategoryData(data);

    await updateBlogCategory(id, validatedData);

    revalidatePath(pagePath);

    return {
      success: true,
      message: "Category updated successfully.",
    };
  } catch (error) {
    console.error("Update blog category error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update category.",
    };
  }
}

export async function deleteBlogCategoryAction(id: string) {
  await requireAdmin();

  try {
    if (!id) {
      throw new Error("Category ID is required.");
    }

    await prisma.$transaction(
      async (tx) => {
        const category = await tx.blogCategory.findUnique({
          where: { id },
          select: {
            id: true,
            name: true,
            _count: {
              select: {
                posts: true,
              },
            },
          },
        });

        if (!category) {
          throw new Error("Category not found.");
        }

        if (category._count.posts > 0) {
          throw new Error(
            `Cannot delete "${category.name}". This category contains ${category._count.posts} blog post(s).`
          );
        }

        await tx.blogCategory.delete({
          where: { id },
        });
      },
      {
        isolationLevel: "Serializable",
      }
    );

    revalidatePath(pagePath);

    return {
      success: true,
      message: "Category deleted successfully.",
    };
  } catch (error) {
    console.error("Delete blog category error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to delete category.",
    };
  }
}
