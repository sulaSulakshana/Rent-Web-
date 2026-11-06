
import { prisma } from "@/lib/prisma/client";

export async function GET() {
  try {
    const result = await prisma.$queryRaw`
      SELECT 1 AS result
    `;

    return Response.json({
      success: true,
      message: "Prisma connected to Supabase successfully!",
      result,
    });
  } catch (error) {
    console.error("Database test failed:", error);

    return Response.json(
      {
        success: false,
        message: "Database connection failed.",
      },
      { status: 500 }
    );
  }
}
