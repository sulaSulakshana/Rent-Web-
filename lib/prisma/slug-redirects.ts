import { prisma } from "@/lib/prisma/client";

/**
 * Get all slug redirects from the database.
 */
export async function getAllSlugRedirects() {
  try {
    const redirects = await prisma.slugRedirect.findMany();

    return redirects;
  } catch (error) {
    console.error("Failed to fetch slug redirects:", error);

    throw new Error("Unable to load slug redirects.");
  }
}