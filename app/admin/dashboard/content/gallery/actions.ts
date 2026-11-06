
"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { createClient } from "@/lib/supabase/server";

import {
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  updateGalleryItemStatus,
  type GalleryItemInput,
} from "@/lib/prisma/gallery";

const galleryPath = "/admin/dashboard/content/gallery";

function refreshGallery() {
  revalidatePath(galleryPath);
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}

// CREATE GALLERY ITEM
export async function createGalleryItemAction(data: GalleryItemInput) {
  try {
    await requireAdmin();

    await createGalleryItem(data);

    refreshGallery();

    return {
      success: true,
      message: "Gallery item created successfully.",
    };
  } catch (error) {
    console.error("Create gallery item action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create gallery item.",
    };
  }
}

// UPDATE GALLERY ITEM
export async function updateGalleryItemAction(
  id: string,
  data: Partial<GalleryItemInput>
) {
  try {
    await requireAdmin();

    if (!id) {
      return {
        success: false,
        message: "Gallery item ID is required.",
      };
    }

    await updateGalleryItem(id, data);

    refreshGallery();

    return {
      success: true,
      message: "Gallery item updated successfully.",
    };
  } catch (error) {
    console.error("Update gallery item action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update gallery item.",
    };
  }
}

// DELETE GALLERY ITEM
export async function deleteGalleryItemAction(id: string) {
  try {
    await requireAdmin();

    if (!id) {
      return {
        success: false,
        message: "Gallery item ID is required.",
      };
    }

    await deleteGalleryItem(id);

    refreshGallery();

    return {
      success: true,
      message: "Gallery item deleted successfully.",
    };
  } catch (error) {
    console.error("Delete gallery item action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to delete gallery item.",
    };
  }
}

// CHANGE GALLERY ITEM STATUS
export async function changeGalleryItemStatusAction(
  id: string,
  status: NonNullable<GalleryItemInput["status"]>
) {
  try {
    await requireAdmin();

    if (!id) {
      return {
        success: false,
        message: "Gallery item ID is required.",
      };
    }

    const allowedStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];

    if (!allowedStatuses.includes(status)) {
      return {
        success: false,
        message: "Invalid gallery status.",
      };
    }

    await updateGalleryItemStatus(id, status);

    refreshGallery();

    return {
      success: true,
      message: "Gallery status updated successfully.",
    };
  } catch (error) {
    console.error("Change gallery status action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update gallery status.",
    };
  }
}

// UPLOAD GALLERY IMAGE TO SUPABASE STORAGE
export async function uploadGalleryImageAction(formData: FormData) {
  try {
    await requireAdmin();

    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return {
        success: false,
        message: "Please select an image.",
      };
    }

    const allowedTypes: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };

    const extension = allowedTypes[file.type];

    if (!extension) {
      return {
        success: false,
        message: "Only JPG, PNG and WEBP images are allowed.",
      };
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      return {
        success: false,
        message: "Image size must be less than 5 MB.",
      };
    }

    const supabase = await createClient();

    const filePath = `gallery/${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("rental-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Gallery image upload failed:", uploadError);

      return {
        success: false,
        message: uploadError.message,
      };
    }

    const { data } = supabase.storage
      .from("rental-images")
      .getPublicUrl(filePath);

    return {
      success: true,
      imageUrl: data.publicUrl,
      message: "Image uploaded successfully.",
    };
  } catch (error) {
    console.error("Upload gallery image action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to upload image.",
    };
  }
}
