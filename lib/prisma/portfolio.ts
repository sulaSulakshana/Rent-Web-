import { prisma } from "@/lib/prisma/client";

/**
 * Get all portfolio projects from the database.
 */
export async function getAllPortfolioProjects() {
  try {
    const projects = await prisma.portfolioProject.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });

    return projects;
  } catch (error) {
    console.error("Failed to fetch portfolio projects:", error);

    throw new Error("Unable to load portfolio projects.");
  }
}