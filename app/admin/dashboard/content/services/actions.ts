
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/require-admin";

import {
  createService,
  updateService,
  deleteService,
  updateServiceStatus,
  type ServiceInput,
} from "@/lib/prisma/services";

// ==========================================
// CONSTANTS
// ==========================================

const servicesPath = "/admin/dashboard/content/services";
const dashboardPath = "/admin/dashboard";

// ==========================================
// REFRESH RELATED PAGES
// ==========================================

function refreshServices() {
  revalidatePath(servicesPath);
  revalidatePath(dashboardPath);
  revalidatePath("/");
}

// ==========================================
// 1. CREATE SERVICE ACTION
// ==========================================

export async function createServiceAction(data: ServiceInput) {
  try {
    await requireAdmin();

    await createService(data);

    refreshServices();

    return {
      success: true,
      message: "Service created successfully.",
    };
  } catch (error) {
    console.error("Create service action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create service.",
    };
  }
}

// ==========================================
// 2. UPDATE SERVICE ACTION
// ==========================================

export async function updateServiceAction(
  id: string,
  data: Partial<ServiceInput>
) {
  try {
    await requireAdmin();

    if (!id) {
      return {
        success: false,
        message: "Service ID is required.",
      };
    }

    await updateService(id, data);

    refreshServices();

    return {
      success: true,
      message: "Service updated successfully.",
    };
  } catch (error) {
    console.error("Update service action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update service.",
    };
  }
}

// ==========================================
// 3. DELETE SERVICE ACTION
// ==========================================

export async function deleteServiceAction(id: string) {
  try {
    await requireAdmin();

    if (!id) {
      return {
        success: false,
        message: "Service ID is required.",
      };
    }

    await deleteService(id);

    refreshServices();

    return {
      success: true,
      message: "Service deleted successfully.",
    };
  } catch (error) {
    console.error("Delete service action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to delete service.",
    };
  }
}

// ==========================================
// 4. CHANGE SERVICE STATUS ACTION
// ==========================================

export async function changeServiceStatusAction(
  id: string,
  status: NonNullable<ServiceInput["status"]>
) {
  try {
    await requireAdmin();

    if (!id) {
      return {
        success: false,
        message: "Service ID is required.",
      };
    }

    const allowedStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];

    if (!allowedStatuses.includes(status)) {
      return {
        success: false,
        message: "Invalid service status.",
      };
    }

    await updateServiceStatus(id, status);

    refreshServices();

    return {
      success: true,
      message: "Service status updated successfully.",
    };
  } catch (error) {
    console.error("Change service status action failed:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update service status.",
    };
  }
}
