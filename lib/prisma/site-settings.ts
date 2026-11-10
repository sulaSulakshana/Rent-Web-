import { prisma } from "@/lib/prisma/client";
import { cacheTag, revalidateTag } from "next/cache";

/**
 * Get the main website settings.
 */
export async function getSiteSettings() {
  "use cache";

  cacheTag("site-settings");

  try {
    return await prisma.siteSetting.findUnique({
      where: {
        id: "main",
      },
    });
  } catch (error) {
    console.error("Failed to fetch site settings:", error);
    throw new Error("Unable to load website settings.");
  }
}

/**
 * Create or update the main website settings.
 */
export async function updateSiteSettings(
  data: {
    siteName?: string;
    tagline?: string | null;
    logoUrl?: string | null;
    faviconUrl?: string | null;
    contactEmail?: string | null;
    contactPhone?: string | null;
    whatsappNumber?: string | null;
    address?: string | null;
    facebookUrl?: string | null;
    instagramUrl?: string | null;
    youtubeUrl?: string | null;
    linkedinUrl?: string | null;
    mapEmbedUrl?: string | null;
    seoTitle?: string | null;
    seoDescription?: string | null;
  }
) {
  try {
    const settings = await prisma.siteSetting.upsert({
      where: {
        id: "main",
      },
      update: data,
      create: {
        id: "main",
        ...data,
      },
    });

    revalidateTag("site-settings", "max");

    return settings;
  } catch (error) {
    console.error("Failed to update site settings:", error);
    throw new Error("Unable to save website settings.");
  }
}