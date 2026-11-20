"use client";

import Link from "next/link";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Images,
  FileText,
  MessageSquare,
  Tags,
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  XCircle,
  TrendingUp,
  BarChart3,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

type AdminInfo = {
  fullName: string | null;
};

type DashboardStats = {
  totalServices: number;
  totalGalleryImages: number;
  totalBlogPosts: number;
  totalInquiries: number;
  totalBookings: number;

  bookingCounts: {
    pending: number;
    confirmed: number;
    rejected: number;
    cancelled: number;
    completed: number;
  };

  inquiryCounts: {
    new: number;
    inProgress: number;
    responded: number;
    closed: number;
  };
};

type MonthlyAnalytics = {
  month: string;
  bookings: number;
  inquiries: number;
};

type DashboardContentProps = {
  admin: AdminInfo;
  stats: DashboardStats;
  monthlyAnalytics: MonthlyAnalytics[];
};

// ==========================================
// REUSABLE STAT CARD
// ==========================================

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconStyle,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  iconStyle: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-500">{title}</span>

        <div className={`rounded-xl p-2 ${iconStyle}`}>
          <Icon size={22} />
        </div>
      </div>

      <h3 className="mt-4 text-3xl font-bold text-slate-900">
        {value.toLocaleString("en-US")}
      </h3>

      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}

// ==========================================
// STATUS CARD
// ==========================================

function StatusCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{title}</p>

      <p className={`mt-2 text-2xl font-bold ${color}`}>
        {value.toLocaleString("en-US")}
      </p>
    </div>
  );
}

// ==========================================
// MONTHLY ANALYTICS CHART
// ==========================================

function MonthlyAnalyticsChart({ data }: { data: MonthlyAnalytics[] }) {
  const maxValue = Math.max(
    1,
    ...data.flatMap((item) => [item.bookings, item.inquiries]),
  );

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
            <BarChart3 size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Monthly Analytics</h3>

            <p className="mt-1 text-xs text-slate-500">
              Booking and inquiry activity over the last 6 months.
            </p>
          </div>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          Last 6 Months
        </span>
      </div>

      {/* LEGEND */}

      <div className="mb-6 flex flex-wrap items-center gap-5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-blue-600" />
          <span className="text-xs font-medium text-slate-600">Bookings</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-emerald-500" />
          <span className="text-xs font-medium text-slate-600">Inquiries</span>
        </div>
      </div>

      {/* CHART */}

      {data.length > 0 ? (
        <div className="grid grid-cols-6 gap-2 sm:gap-4">
          {data.map((item) => {
            const bookingHeight =
              item.bookings > 0
                ? Math.max((item.bookings / maxValue) * 100, 5)
                : 0;

            const inquiryHeight =
              item.inquiries > 0
                ? Math.max((item.inquiries / maxValue) * 100, 5)
                : 0;

            return (
              <div key={item.month} className="min-w-0">
                <div className="mb-2 flex h-44 items-end justify-center gap-1 border-b border-slate-200 px-1 sm:gap-2">
                  <div className="flex h-full w-full max-w-7 items-end">
                    <div
                      title={`Bookings: ${item.bookings}`}
                      className="w-full rounded-t-md bg-blue-600 transition-all duration-500"
                      style={{
                        height: `${bookingHeight}%`,
                      }}
                    />
                  </div>

                  <div className="flex h-full w-full max-w-7 items-end">
                    <div
                      title={`Inquiries: ${item.inquiries}`}
                      className="w-full rounded-t-md bg-emerald-500 transition-all duration-500"
                      style={{
                        height: `${inquiryHeight}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="text-center">
                  <p className="truncate text-[10px] font-semibold text-slate-600 sm:text-xs">
                    {item.month}
                  </p>

                  <p className="mt-2 text-[10px] text-blue-600 sm:text-xs">
                    B: {item.bookings}
                  </p>

                  <p className="text-[10px] text-emerald-600 sm:text-xs">
                    I: {item.inquiries}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl bg-slate-50 px-4 py-10 text-center">
          <BarChart3 className="mx-auto mb-2 text-slate-400" size={28} />

          <p className="text-sm font-medium text-slate-600">
            No monthly analytics available.
          </p>
        </div>
      )}
    </section>
  );
}

type PieChartDatum = {
  name: string;
  value: number;
  color: string;
};

function StatusPieChart({
  title,
  description,
  data,
}: {
  title: string;
  description: string;
  data: PieChartDatum[];
}) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4">
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <div className="grid items-center gap-3 sm:grid-cols-2">
        <div className="relative h-56 min-w-0">
          {total > 0 ? (
            <>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={88}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {data.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => Number(value).toLocaleString("en-US")}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-medium text-slate-500">
                  Total
                </span>
                <span className="mt-1 text-2xl font-bold text-slate-900">
                  {total.toLocaleString("en-US")}
                </span>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-500">
              No records yet
            </div>
          )}
        </div>

        <ul className="space-y-3">
          {data.map((item) => {
            const percentage =
              total > 0 ? Math.round((item.value / total) * 100) : 0;

            return (
              <li
                key={item.name}
                className="flex items-center justify-between gap-3"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate text-sm text-slate-600">
                    {item.name}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="text-sm font-semibold text-slate-900">
                    {item.value.toLocaleString("en-US")}
                  </span>
                  <span className="ml-2 text-xs text-slate-400">
                    {percentage}%
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// ==========================================
// DASHBOARD CONTENT
// ==========================================

export default function DashboardContent({
  admin,
  stats,
  monthlyAnalytics,
}: DashboardContentProps) {
  const adminName = admin.fullName?.trim() || "Administrator";
  const bookingStatusData: PieChartDatum[] = [
    { name: "Pending", value: stats.bookingCounts.pending, color: "#f59e0b" },
    {
      name: "Confirmed",
      value: stats.bookingCounts.confirmed,
      color: "#22c55e",
    },
    { name: "Rejected", value: stats.bookingCounts.rejected, color: "#ef4444" },
    {
      name: "Cancelled",
      value: stats.bookingCounts.cancelled,
      color: "#94a3b8",
    },
    {
      name: "Completed",
      value: stats.bookingCounts.completed,
      color: "#3b82f6",
    },
  ];
  const inquiryStatusData: PieChartDatum[] = [
    { name: "New", value: stats.inquiryCounts.new, color: "#3b82f6" },
    {
      name: "In Progress",
      value: stats.inquiryCounts.inProgress,
      color: "#f59e0b",
    },
    {
      name: "Responded",
      value: stats.inquiryCounts.responded,
      color: "#22c55e",
    },
    { name: "Closed", value: stats.inquiryCounts.closed, color: "#94a3b8" },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      {/* WELCOME SECTION */}

      <div className="mb-7 rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-5 text-white shadow-lg sm:p-6">
        <p className="text-sm text-blue-100">Welcome to Rent.lk</p>

        <h3 className="mt-2 text-xl font-bold sm:text-2xl">
          Hello, {adminName}!
        </h3>

        <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
          Manage website content, rental services, gallery images, bookings and
          customer inquiries from your dashboard.
        </p>
      </div>

      {/* QUICK ACTIONS */}

      <div className="mb-7">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">Quick Actions</h3>

          <p className="mt-1 text-sm text-slate-500">
            Quickly access your dashboard management tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Link
            href="/admin/dashboard/content/categories"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
              <Tags size={23} />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Manage Categories
              </h4>

              <p className="mt-1 text-xs text-slate-500">
                Add, edit and manage categories
              </p>
            </div>
          </Link>

          <Link
            href="/admin/dashboard/bookings"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white">
              <CalendarCheck size={23} />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">Manage Bookings</h4>

              <p className="mt-1 text-xs text-slate-500">
                View and manage rental bookings
              </p>
            </div>
          </Link>

          <Link
            href="/admin/dashboard/inquiries"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
              <MessageSquare size={23} />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">Manage Inquiries</h4>

              <p className="mt-1 text-xs text-slate-500">
                View customer messages
              </p>
            </div>
          </Link>

          <Link
            href="/admin/dashboard"
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
              <LayoutDashboard size={23} />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">Dashboard</h4>

              <p className="mt-1 text-xs text-slate-500">
                View dashboard overview
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* GENERAL STATISTICS */}

      <section className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Website Statistics
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Overview of your website content.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Services"
            value={stats.totalServices}
            description="Total database records"
            icon={BriefcaseBusiness}
            iconStyle="bg-blue-50 text-blue-600"
          />

          <StatCard
            title="Gallery Images"
            value={stats.totalGalleryImages}
            description="Total database records"
            icon={Images}
            iconStyle="bg-purple-50 text-purple-600"
          />

          <StatCard
            title="Blog Posts"
            value={stats.totalBlogPosts}
            description="Total database records"
            icon={FileText}
            iconStyle="bg-green-50 text-green-600"
          />

          <StatCard
            title="Customer Inquiries"
            value={stats.totalInquiries}
            description="Total customer inquiries"
            icon={MessageSquare}
            iconStyle="bg-emerald-50 text-emerald-600"
          />
        </div>
      </section>

      {/* BOOKING ANALYTICS */}

      <section className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Booking Analytics
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Rental booking totals and current status overview.
          </p>
        </div>

        <div className="mb-4">
          <StatCard
            title="Total Bookings"
            value={stats.totalBookings}
            description="All rental booking requests"
            icon={CalendarCheck}
            iconStyle="bg-blue-50 text-blue-600"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatusCard
            title="Pending"
            value={stats.bookingCounts.pending}
            color="text-amber-600"
          />

          <StatusCard
            title="Confirmed"
            value={stats.bookingCounts.confirmed}
            color="text-green-600"
          />

          <StatusCard
            title="Rejected"
            value={stats.bookingCounts.rejected}
            color="text-red-600"
          />

          <StatusCard
            title="Cancelled"
            value={stats.bookingCounts.cancelled}
            color="text-slate-600"
          />

          <StatusCard
            title="Completed"
            value={stats.bookingCounts.completed}
            color="text-blue-600"
          />
        </div>
      </section>

      {/* INQUIRY ANALYTICS */}

      <section className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Inquiry Analytics
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Customer inquiry status overview.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatusCard
            title="New Inquiries"
            value={stats.inquiryCounts.new}
            color="text-blue-600"
          />

          <StatusCard
            title="In Progress"
            value={stats.inquiryCounts.inProgress}
            color="text-amber-600"
          />

          <StatusCard
            title="Responded"
            value={stats.inquiryCounts.responded}
            color="text-green-600"
          />

          <StatusCard
            title="Closed"
            value={stats.inquiryCounts.closed}
            color="text-slate-600"
          />
        </div>
      </section>

      {/* MONTHLY ANALYTICS */}

      <MonthlyAnalyticsChart data={monthlyAnalytics} />

      {/* SUMMARY */}

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
            <TrendingUp size={21} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Business Overview</h3>

            <p className="mt-1 text-xs text-slate-500">
              Current booking and inquiry workload.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertCircle size={18} />
              <span className="text-sm font-medium">Pending Bookings</span>
            </div>

            <p className="mt-2 text-2xl font-bold text-amber-800">
              {stats.bookingCounts.pending.toLocaleString("en-US")}
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <MessageSquare size={18} />
              <span className="text-sm font-medium">New Inquiries</span>
            </div>

            <p className="mt-2 text-2xl font-bold text-blue-800">
              {stats.inquiryCounts.new.toLocaleString("en-US")}
            </p>
          </div>

          <div className="rounded-xl bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle2 size={18} />
              <span className="text-sm font-medium">Confirmed Bookings</span>
            </div>

            <p className="mt-2 text-2xl font-bold text-green-800">
              {stats.bookingCounts.confirmed.toLocaleString("en-US")}
            </p>
          </div>

          <div className="rounded-xl bg-red-50 p-4">
            <div className="flex items-center gap-2 text-red-700">
              <XCircle size={18} />
              <span className="text-sm font-medium">Rejected Bookings</span>
            </div>

            <p className="mt-2 text-2xl font-bold text-red-800">
              {stats.bookingCounts.rejected.toLocaleString("en-US")}
            </p>
          </div>
        </div>
      </section>

      {/* STATUS ANALYSIS */}

      <section className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">Status Analysis</h3>
          <p className="mt-1 text-sm text-slate-500">
            Distribution of booking and customer inquiry statuses.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <StatusPieChart
            title="Booking Status"
            description="Breakdown of all rental bookings."
            data={bookingStatusData}
          />
          <StatusPieChart
            title="Inquiry Status"
            description="Breakdown of customer inquiries."
            data={inquiryStatusData}
          />
        </div>
      </section>

      {/* FOOTER */}

      <footer className="mt-8 text-center text-xs text-slate-400">
        Â© 2026 Rent.lk Admin Dashboard. All rights reserved.
      </footer>
    </div>
  );
}
