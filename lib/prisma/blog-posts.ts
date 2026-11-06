
import { prisma } from "@/lib/prisma/client";

export type BlogPostStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface BlogPostInput {
  categoryId?: string | null;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  coverImageUrl?: string | null;
  authorName?: string | null;
  status: BlogPostStatus;
  isFeatured: boolean;
  sortOrder: number;
  publishedAt?: Date | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export async function getAllBlogPosts() {
  return prisma.blogPost.findMany({
    orderBy: [
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
    include: {
      category: true,
    },
  });
}

export async function getPublishedBlogPosts() {
  return prisma.blogPost.findMany({
    where: {
      status: "PUBLISHED",
    },
    orderBy: [
      { isFeatured: "desc" },
      { publishedAt: "desc" },
    ],
    include: {
      category: true,
    },
  });
}

export async function getBlogPostById(id: string) {
  return prisma.blogPost.findUnique({
    where: { id },
    include: {
      category: true,
    },
  });
}

export async function createBlogPost(data: BlogPostInput) {
  return prisma.blogPost.create({
    data: {
      categoryId: data.categoryId || null,
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt || null,
      content: data.content,
      coverImageUrl: data.coverImageUrl || null,
      authorName: data.authorName || null,
      status: data.status,
      isFeatured: data.isFeatured,
      sortOrder: data.sortOrder,
      publishedAt: data.publishedAt || null,
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
    },
  });
}

export async function updateBlogPost(
  id: string,
  data: BlogPostInput
) {
  return prisma.blogPost.update({
    where: { id },
    data: {
      categoryId: data.categoryId || null,
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt || null,
      content: data.content,
      coverImageUrl: data.coverImageUrl || null,
      authorName: data.authorName || null,
      status: data.status,
      isFeatured: data.isFeatured,
      sortOrder: data.sortOrder,
      publishedAt: data.publishedAt || null,
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
    },
  });
}

export async function deleteBlogPost(id: string) {
  return prisma.blogPost.delete({
    where: { id },
  });
}

export async function searchBlogPosts(query: string) {
  return prisma.blogPost.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { slug: { contains: query, mode: "insensitive" } },
        { excerpt: { contains: query, mode: "insensitive" } },
        { content: { contains: query, mode: "insensitive" } },
        { authorName: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: {
      createdAt: "desc",
    },
    include: {
      category: true,
    },
  });
}
