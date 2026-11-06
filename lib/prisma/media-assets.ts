import { prisma } from "@/lib/prisma/client";

/**
 * Get all media assets from the database.
 */
export async function getAllMediaAssets() {
  try {
    const mediaAssets = await prisma.mediaAsset.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return mediaAssets;
  } catch (error) {
    console.error("Failed to fetch media assets:", error);

    throw new Error("Unable to load media assets.");
  }
}