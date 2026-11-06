import { prisma } from "@/lib/prisma/client";

/**
 * Get all admin users from the database.
 */
export async function getAllAdminUsers() {
  try {
    const adminUsers = await prisma.adminUser.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return adminUsers;
  } catch (error) {
    console.error("Failed to fetch admin users:", error);

    throw new Error("Unable to load admin users.");
  }
}