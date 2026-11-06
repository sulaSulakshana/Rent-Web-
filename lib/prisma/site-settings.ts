import { prisma } from "@/lib/prisma/client";

/**
 * Get the main website settings.
 */
export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSetting.findUnique({
      where: {
        id: "main",
      },
    });

    return settings;
  } catch (error) {
    console.error("Failed to fetch site settings:", error);

    throw new Error("Unable to load website settings.");
  }
}