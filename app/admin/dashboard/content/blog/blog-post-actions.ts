"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";

import {
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  type BlogPostInput,
} from "@/lib/prisma/blog-posts";

const BLOG_PATH = "/admin/dashboard/content/blog";

function validateBlogPost(data: BlogPostInput) {
  if (!data.title.trim()) {
    throw new Error("Blog post title is required.");
  }

  if (!data.slug.trim()) {
    throw new Error("Blog post slug is required.");
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
    throw new Error(
      "Slug must contain lowercase letters, numbers and hyphens only."
    );
  }

  if (!data.content.trim()) {
    throw new Error("Blog post content is required.");
  }

  if (data.title.length > 200) {
    throw new Error("Title cannot exceed 200 characters.");
  }

  if (data.slug.length > 220) {
    throw new Error("Slug cannot exceed 220 characters.");
  }

  if (data.excerpt && data.excerpt.length > 500) {
    throw new Error("Excerpt cannot exceed 500 characters.");
  }

  if (!Number.isInteger(data.sortOrder) || data.sortOrder < 0) {
    throw new Error("Sort order must be a non-negative number.");
  }
}

export async function createBlogPostAction(data: BlogPostInput) {
  try {
    await requireAdmin();
    validateBlogPost(data);

    await createBlogPost(data);

    revalidatePath(BLOG_PATH);

    return {
      success: true,
      message: "Blog post created successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create blog post.",
    };
  }
}

export async function updateBlogPostAction(
  id: string,
  data: BlogPostInput
) {
  try {
    await requireAdmin();

    if (!id) {
      throw new Error("Blog post ID is required.");
    }

    validateBlogPost(data);

    await updateBlogPost(id, data);

    revalidatePath(BLOG_PATH);

    return {
      success: true,
      message: "Blog post updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update blog post.",
    };
  }
}

export async function deleteBlogPostAction(id: string) {
  try {
    await requireAdmin();

    if (!id) {
      throw new Error("Blog post ID is required.");
    }

    await deleteBlogPost(id);

    revalidatePath(BLOG_PATH);

    return {
      success: true,
      message: "Blog post deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete blog post.",
    };
  }
}