
import { prisma } from "@/lib/prisma/client";

export interface BlogCategoryInput {
  name: string;
  slug: string;
  description?: string | null;
  isActive: boolean;
  sortOrder: number;
}

export async function getAllBlogCategories() {
  return prisma.blogCategory.findMany({
    orderBy: [
      { sortOrder: "asc" },
      { name: "asc" },
    ],
    include: {
      _count: {
        select: { posts: true },
      },
    },
  });
}

export async function getActiveBlogCategories() {
  return prisma.blogCategory.findMany({
    where: { isActive: true },
    orderBy: [
      { sortOrder: "asc" },
      { name: "asc" },
    ],
  });
}

export async function getBlogCategoryById(id: string) {
  return prisma.blogCategory.findUnique({
    where: { id },
    include: {
      _count: {
        select: { posts: true },
      },
    },
  });
}

export async function createBlogCategory(data: BlogCategoryInput) {
  return prisma.blogCategory.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      isActive: data.isActive,
      sortOrder: data.sortOrder,
    },
  });
}

export async function updateBlogCategory(
  id: string,
  data: BlogCategoryInput
) {
  return prisma.blogCategory.update({
    where: { id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      isActive: data.isActive,
      sortOrder: data.sortOrder,
    },
  });
}

export async function deleteBlogCategory(id: string) {
  return prisma.blogCategory.delete({
    where: { id },
  });
}

export async function searchBlogCategories(query: string) {
  return prisma.blogCategory.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { slug: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: [
      { sortOrder: "asc" },
      { name: "asc" },
    ],
  });
}
