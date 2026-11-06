import { prisma } from "@/lib/prisma/client";

/**
 * Get all blog posts from the database.
 */
export async function getAllBlogPosts() {
  try {
    const posts = await prisma.blogPost.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return posts;
  } catch (error) {
    console.error("Failed to fetch blog posts:", error);

    throw new Error("Unable to load blog posts.");
  }
}