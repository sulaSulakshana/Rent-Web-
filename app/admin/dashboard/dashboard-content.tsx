
"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  Home,
  BriefcaseBusiness,
  Images,
  FileText,
  MessageSquare,
  Clock3,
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
  email: string;
  role: string;
};

type DashboardStats = {
  totalServices: number;
  totalGalleryImages: number;
  totalBlogPosts: number;
  totalPortfolioProjects: number;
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

type RecentActivity = {
  id: string;
  type:
    | "service"
    | "gallery"
    | "blog"
    | "portfolio"
    | "inquiry"
    | "booking";
  description: string;
  createdAt: string;
};

type DashboardContentProps = {
  admin: AdminInfo;
  stats: DashboardStats;
  recentActivities: RecentActivity[];
  monthlyAnalytics: MonthlyAnalytics[];
};

// ==========================================
// ACTIVITY CONFIGURATION
// ==========================================

const activityConfig = {
  service: {
    label: "Service Added",
    icon: BriefcaseBusiness,
    style: "bg-blue-50 text-blue-600",
  },

  gallery: {
    label: "Gallery Item Added",
    icon: Images,
    style: "bg-purple-50 text-purple-600",
  },

  blog: {
    label: "Blog Post Added",
    icon: FileText,
    style: "bg-green-50 text-green-600",
  },

  portfolio: {
    label: "Portfolio Project Added",
    icon: Home,
    style: "bg-orange-50 text-orange-600",
  },

  inquiry: {
    label: "New Customer Inquiry",
    icon: MessageSquare,
    style: "bg-emerald-50 text-emerald-600",
  },

  booking: {
    label: "New Rental Booking",
    icon: CalendarCheck,
    style: "bg-amber-50 text-amber-600",
  },
};

// ==========================================
// DATE FORMAT
// ==========================================

function formatActivityDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Colombo",
  }).format(new Date(date));
}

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
        <span className="text-sm font-medium text-slate-500">
          {title}
        </span>

        <div className={`rounded-xl p-2 ${iconStyle}`}>
          <Icon size={22} />
        </div>
      </div>

      <h3 className="mt-4 text-3xl font-bold text-slate-900">
        {value.toLocaleString("en-US")}
      </h3>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>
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

function MonthlyAnalyticsChart({
  data,
}: {
  data: MonthlyAnalytics[];
}) {
  const maxValue = Math.max(
    1,
    ...data.flatMap((item) => [
      item.bookings,
      item.inquiries,
    ])
  );

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
            <BarChart3 size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Monthly Analytics
            </h3>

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
          <span className="text-xs font-medium text-slate-600">
            Bookings
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-emerald-500" />
          <span className="text-xs font-medium text-slate-600">
            Inquiries
          </span>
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
              <div
                key={item.month}
                className="min-w-0"
              >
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
          <BarChart3
            className="mx-auto mb-2 text-slate-400"
            size={28}
          />

          <p className="text-sm font-medium text-slate-600">
            No monthly analytics available.
          </p>
        </div>
      )}
    </section>
  );
}

// ==========================================
// DASHBOARD CONTENT
// ==========================================

export default function DashboardContent({
  admin,
  stats,
  recentActivities,
  monthlyAnalytics,
}: DashboardContentProps) {
  const adminName = admin.fullName?.trim() || "Administrator";

  return (
    <div className="mx-auto max-w-7xl">

      {/* WELCOME SECTION */}

      <div className="mb-7 rounded-2xl bg-gradient-to-r from-blue-700 to-blue-500 p-5 text-white shadow-lg sm:p-6">
        <p className="text-sm text-blue-100">
          Welcome to Rent.lk
        </p>

        <h3 className="mt-2 text-xl font-bold sm:text-2xl">
          Hello, {adminName}!
        </h3>

        <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
          Manage website content, rental services, gallery images,
          bookings and customer inquiries from your dashboard.
        </p>
      </div>

      {/* QUICK ACTIONS */}

      <div className="mb-7">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Quick Actions
          </h3>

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
              <h4 className="font-semibold text-slate-900">
                Manage Bookings
              </h4>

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
              <h4 className="font-semibold text-slate-900">
                Manage Inquiries
              </h4>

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
              <h4 className="font-semibold text-slate-900">
                Dashboard
              </h4>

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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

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
            title="Portfolio Projects"
            value={stats.totalPortfolioProjects}
            description="Total database records"
            icon={Home}
            iconStyle="bg-orange-50 text-orange-600"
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
            <h3 className="font-bold text-slate-900">
              Business Overview
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Current booking and inquiry workload.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-xl bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertCircle size={18} />
              <span className="text-sm font-medium">
                Pending Bookings
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-amber-800">
              {stats.bookingCounts.pending.toLocaleString("en-US")}
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <MessageSquare size={18} />
              <span className="text-sm font-medium">
                New Inquiries
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-blue-800">
              {stats.inquiryCounts.new.toLocaleString("en-US")}
            </p>
          </div>

          <div className="rounded-xl bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle2 size={18} />
              <span className="text-sm font-medium">
                Confirmed Bookings
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-green-800">
              {stats.bookingCounts.confirmed.toLocaleString("en-US")}
            </p>
          </div>

          <div className="rounded-xl bg-red-50 p-4">
            <div className="flex items-center gap-2 text-red-700">
              <XCircle size={18} />
              <span className="text-sm font-medium">
                Rejected Bookings
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-red-800">
              {stats.bookingCounts.rejected.toLocaleString("en-US")}
            </p>
          </div>

        </div>
      </section>

      {/* BOTTOM SECTIONS */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* RECENT ACTIVITY */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Recent Activity
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Latest records from your database
              </p>
            </div>

            <Clock3 size={19} className="text-slate-400" />
          </div>

          <div className="space-y-5">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => {
                const config = activityConfig[activity.type];
                const Icon = config.icon;

                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3"
                  >
                    <div className={`rounded-xl p-2 ${config.style}`}>
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {config.label}
                      </p>

                      <p className="mt-1 break-words text-sm text-slate-600">
                        {activity.description}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {formatActivityDate(activity.createdAt)}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
                <Clock3
                  className="mx-auto mb-2 text-slate-400"
                  size={24}
                />

                <p className="text-sm font-medium text-slate-600">
                  No recent records yet.
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  New services, bookings and inquiries will appear here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* PROJECT INFORMATION */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-5 font-bold text-slate-900">
            Project Information
          </h3>

          <div className="space-y-4">

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <span className="text-sm text-slate-500">
                Project Name
              </span>

              <span className="text-right text-sm font-semibold text-slate-800">
                Rent.lk
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <span className="text-sm text-slate-500">
                Website Type
              </span>

              <span className="text-right text-sm font-semibold text-slate-800">
                Rental Services
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <span className="text-sm text-slate-500">
                Database
              </span>

              <span className="text-right text-sm font-semibold text-slate-800">
                Supabase
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <span className="text-sm text-slate-500">
                Admin Role
              </span>

              <span className="text-right text-sm font-semibold text-slate-800">
                {admin.role}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                Admin Panel
              </span>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                Connected
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* FOOTER */}

      <footer className="mt-8 text-center text-xs text-slate-400">
        © 2026 Rent.lk Admin Dashboard. All rights reserved.
      </footer>

    </div>
  );
}
