
import { prisma } from "@/lib/prisma/client";

// ==========================================
// MONTHLY ANALYTICS
// ==========================================

export async function getMonthlyAnalytics() {
  const now = new Date();

  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - (5 - index),
      1
    );

    return {
      year: date.getFullYear(),
      month: date.getMonth(),
      label: new Intl.DateTimeFormat("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "Asia/Colombo",
      }).format(date),
    };
  });

  const firstMonth = new Date(
    months[0].year,
    months[0].month,
    1
  );

  const nextMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    1
  );

  const [bookings, inquiries] = await Promise.all([
    prisma.booking.findMany({
      where: {
        createdAt: {
          gte: firstMonth,
          lt: nextMonth,
        },
      },
      select: {
        createdAt: true,
      },
    }),

    prisma.inquiry.findMany({
      where: {
        createdAt: {
          gte: firstMonth,
          lt: nextMonth,
        },
      },
      select: {
        createdAt: true,
      },
    }),
  ]);

  return months.map((month) => {
    const monthlyBookings = bookings.filter((item) => {
      const date = item.createdAt;

      return (
        date.getFullYear() === month.year &&
        date.getMonth() === month.month
      );
    }).length;

    const monthlyInquiries = inquiries.filter((item) => {
      const date = item.createdAt;

      return (
        date.getFullYear() === month.year &&
        date.getMonth() === month.month
      );
    }).length;

    return {
      month: month.label,
      bookings: monthlyBookings,
      inquiries: monthlyInquiries,
    };
  });
}
