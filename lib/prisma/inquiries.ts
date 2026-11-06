import { prisma } from "@/lib/prisma/client";

/**
 * Get all customer inquiries from the database.
 */
export async function getAllInquiries() {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return inquiries;
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);

    throw new Error("Unable to load customer inquiries.");
  }
}