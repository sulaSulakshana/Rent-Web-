
"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { updateSiteSettings } from "@/lib/prisma/site-settings";

export type SettingsActionState = {
  success: boolean;
  message: string;
};

export async function saveSiteSettings(
  _previousState: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  try {
    await requireAdmin();

    const siteName = String(formData.get("siteName") || "").trim();

    if (!siteName) {
      return {
        success: false,
        message: "Website name is required.",
      };
    }

    await updateSiteSettings({
      siteName,
      tagline: String(formData.get("tagline") || "").trim() || null,
      logoUrl: String(formData.get("logoUrl") || "").trim() || null,
      faviconUrl: String(formData.get("faviconUrl") || "").trim() || null,
      contactEmail: String(formData.get("contactEmail") || "").trim() || null,
      contactPhone: String(formData.get("contactPhone") || "").trim() || null,
      whatsappNumber: String(formData.get("whatsappNumber") || "").trim() || null,
      address: String(formData.get("address") || "").trim() || null,
      facebookUrl: String(formData.get("facebookUrl") || "").trim() || null,
      instagramUrl: String(formData.get("instagramUrl") || "").trim() || null,
      youtubeUrl: String(formData.get("youtubeUrl") || "").trim() || null,
      linkedinUrl: String(formData.get("linkedinUrl") || "").trim() || null,
      mapEmbedUrl: String(formData.get("mapEmbedUrl") || "").trim() || null,
      seoTitle: String(formData.get("seoTitle") || "").trim() || null,
      seoDescription: String(formData.get("seoDescription") || "").trim() || null,
    });

    revalidatePath("/admin/dashboard/settings");
    revalidatePath("/");

    return {
      success: true,
      message: "Website settings saved successfully!",
    };
  } catch (error) {
    console.error("Save website settings error:", error);

    return {
      success: false,
      message: "Unable to save website settings. Please try again.",
    };
  }
}
