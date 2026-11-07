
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
    totalPortfolioProjects,
    totalInquiries,
    totalBookings,
    bookingStatusCounts,
    inquiryStatusCounts,
    latestServices,
    latestGalleryItems,
    latestBlogPosts,
    latestPortfolioProjects,
    latestInquiries,
    latestBookings,
    monthlyAnalytics,
  ] = await Promise.all([
    prisma.service.count(),
    prisma.galleryItem.count(),
    prisma.blogPost.count(),
    prisma.portfolioProject.count(),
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

    prisma.service.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    }),

    prisma.galleryItem.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    }),

    prisma.blogPost.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    }),

    prisma.portfolioProject.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    }),

    prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    }),

    prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        bookingNumber: true,
        customerName: true,
        createdAt: true,
      },
    }),

    getMonthlyAnalytics(),
  ]);

  const bookingCounts = {
    pending: bookingStatusCounts.find(
      (item) => item.status === "PENDING"
    )?._count.id ?? 0,

    confirmed: bookingStatusCounts.find(
      (item) => item.status === "CONFIRMED"
    )?._count.id ?? 0,

    rejected: bookingStatusCounts.find(
      (item) => item.status === "REJECTED"
    )?._count.id ?? 0,

    cancelled: bookingStatusCounts.find(
      (item) => item.status === "CANCELLED"
    )?._count.id ?? 0,

    completed: bookingStatusCounts.find(
      (item) => item.status === "COMPLETED"
    )?._count.id ?? 0,
  };

  const inquiryCounts = {
    new: inquiryStatusCounts.find(
      (item) => item.status === "NEW"
    )?._count.id ?? 0,

    inProgress: inquiryStatusCounts.find(
      (item) => item.status === "IN_PROGRESS"
    )?._count.id ?? 0,

    responded: inquiryStatusCounts.find(
      (item) => item.status === "RESPONDED"
    )?._count.id ?? 0,

    closed: inquiryStatusCounts.find(
      (item) => item.status === "CLOSED"
    )?._count.id ?? 0,
  };

  const recentActivities = [
    ...latestServices.map((item) => ({
      id: `service-${item.id}`,
      type: "service" as const,
      description: item.name,
      createdAt: item.createdAt.toISOString(),
    })),

    ...latestGalleryItems.map((item) => ({
      id: `gallery-${item.id}`,
      type: "gallery" as const,
      description: item.title,
      createdAt: item.createdAt.toISOString(),
    })),

    ...latestBlogPosts.map((item) => ({
      id: `blog-${item.id}`,
      type: "blog" as const,
      description: item.title,
      createdAt: item.createdAt.toISOString(),
    })),

    ...latestPortfolioProjects.map((item) => ({
      id: `portfolio-${item.id}`,
      type: "portfolio" as const,
      description: item.title,
      createdAt: item.createdAt.toISOString(),
    })),

    ...latestInquiries.map((item) => ({
      id: `inquiry-${item.id}`,
      type: "inquiry" as const,
      description: item.name,
      createdAt: item.createdAt.toISOString(),
    })),

    ...latestBookings.map((item) => ({
      id: `booking-${item.id}`,
      type: "booking" as const,
      description: `${item.bookingNumber} - ${item.customerName}`,
      createdAt: item.createdAt.toISOString(),
    })),
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 8);

  return (
    <DashboardContent
      admin={{
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
      }}
      stats={{
        totalServices,
        totalGalleryImages,
        totalBlogPosts,
        totalPortfolioProjects,
        totalInquiries,
        totalBookings,
        bookingCounts,
        inquiryCounts,
      }}
      recentActivities={recentActivities}
      monthlyAnalytics={monthlyAnalytics}
    />
  );
}
