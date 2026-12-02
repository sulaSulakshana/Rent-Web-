import { connection } from "next/server";
import { requireAdmin } from "@/lib/admin/require-admin";
import { prisma } from "@/lib/prisma/client";
import { getMonthlyAnalytics } from "@/lib/prisma/dashboard-analytics";
import DashboardContent from "./dashboard-content";

export const instant = false;

export default async function AdminDashboardPage() {
  await connection();

  const { admin } = await requireAdmin();

  const [
    totalServices,
    totalGalleryImages,
    totalBlogPosts,
    totalInquiries,
    totalBookings,
    bookingStatusCounts,
    inquiryStatusCounts,
    monthlyAnalytics,
    recentBookings,
    recentInquiries,
  ] = await Promise.all([
    prisma.service.count(),
    prisma.galleryItem.count(),
    prisma.blogPost.count(),
    prisma.inquiry.count(),
    prisma.booking.count(),

    prisma.booking.groupBy({
      by: ["status"],
      _count: { id: true },
    }),

    prisma.inquiry.groupBy({
      by: ["status"],
      _count: { id: true },
    }),

    getMonthlyAnalytics(),
    prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        customerName: true,
        createdAt: true,
      },
    }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    }),
  ]);

  const bookingCounts = {
    pending:
      bookingStatusCounts.find((item) => item.status === "PENDING")?._count
        .id ?? 0,

    confirmed:
      bookingStatusCounts.find((item) => item.status === "CONFIRMED")?._count
        .id ?? 0,

    rejected:
      bookingStatusCounts.find((item) => item.status === "REJECTED")?._count
        .id ?? 0,

    cancelled:
      bookingStatusCounts.find((item) => item.status === "CANCELLED")?._count
        .id ?? 0,

    completed:
      bookingStatusCounts.find((item) => item.status === "COMPLETED")?._count
        .id ?? 0,
  };

  const inquiryCounts = {
    new:
      inquiryStatusCounts.find((item) => item.status === "NEW")?._count.id ?? 0,

    inProgress:
      inquiryStatusCounts.find((item) => item.status === "IN_PROGRESS")?._count
        .id ?? 0,

    responded:
      inquiryStatusCounts.find((item) => item.status === "RESPONDED")?._count
        .id ?? 0,

    closed:
      inquiryStatusCounts.find((item) => item.status === "CLOSED")?._count.id ??
      0,
  };

  return (
    <DashboardContent
      admin={{
        fullName: admin.fullName,
      }}
      stats={{
        totalServices,
        totalGalleryImages,
        totalBlogPosts,
        totalInquiries,
        totalBookings,
        bookingCounts,
        inquiryCounts,
      }}
      monthlyAnalytics={monthlyAnalytics}
      recentActivity={{
        bookings: recentBookings,
        inquiries: recentInquiries,
      }}
    />
  );
}
