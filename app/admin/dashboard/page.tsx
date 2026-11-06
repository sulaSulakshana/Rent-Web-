
import { connection } from "next/server";
import { requireAdmin } from "@/lib/admin/require-admin";
import { prisma } from "@/lib/prisma/client";
import DashboardContent from "./dashboard-content";

export const instant = false;

export default async function AdminDashboardPage() {
  // Wait until a real request comes in
  await connection();

  // Check logged-in administrator
  const { admin } = await requireAdmin();

  // Get dashboard statistics and recent database records
  const [
    totalServices,
    totalGalleryImages,
    totalBlogPosts,
    totalPortfolioProjects,
    totalInquiries,
    latestServices,
    latestGalleryItems,
    latestBlogPosts,
    latestPortfolioProjects,
    latestInquiries,
  ] = await Promise.all([
    // Statistics
    prisma.service.count(),
    prisma.galleryItem.count(),
    prisma.blogPost.count(),
    prisma.portfolioProject.count(),
    prisma.inquiry.count(),

    // Latest Services
    prisma.service.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    }),

    // Latest Gallery Items
    prisma.galleryItem.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    }),

    // Latest Blog Posts
    prisma.blogPost.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    }),

    // Latest Portfolio Projects
    prisma.portfolioProject.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    }),

    // Latest Customer Inquiries
    prisma.inquiry.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        createdAt: true,
      },
    }),
  ]);

  // Combine all recent records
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
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 6);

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
      }}
      recentActivities={recentActivities}
    />
  );
}
