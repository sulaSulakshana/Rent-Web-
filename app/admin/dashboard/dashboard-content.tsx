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
};

type RecentActivity = {
  id: string;
  type: "service" | "gallery" | "blog" | "portfolio" | "inquiry";
  description: string;
  createdAt: string;
};

type DashboardContentProps = {
  admin: AdminInfo;
  stats: DashboardStats;
  recentActivities: RecentActivity[];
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
// DASHBOARD CONTENT
// ==========================================

export default function DashboardContent({
  admin,
  stats,
  recentActivities,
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

          {/* MANAGE CATEGORIES */}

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

          {/* DASHBOARD OVERVIEW */}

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
                View dashboard statistics
              </p>
            </div>
          </Link>

        </div>
      </div>

      {/* STATISTICS */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        {/* TOTAL SERVICES */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Total Services
            </span>

            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <BriefcaseBusiness size={22} />
            </div>
          </div>

          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            {stats.totalServices.toLocaleString("en-US")}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            Total database records
          </p>
        </div>

        {/* GALLERY IMAGES */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Gallery Images
            </span>

            <div className="rounded-xl bg-purple-50 p-2 text-purple-600">
              <Images size={22} />
            </div>
          </div>

          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            {stats.totalGalleryImages.toLocaleString("en-US")}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            Total database records
          </p>
        </div>

        {/* BLOG POSTS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Blog Posts
            </span>

            <div className="rounded-xl bg-green-50 p-2 text-green-600">
              <FileText size={22} />
            </div>
          </div>

          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            {stats.totalBlogPosts.toLocaleString("en-US")}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            Total database records
          </p>
        </div>

        {/* PORTFOLIO PROJECTS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Portfolio Projects
            </span>

            <div className="rounded-xl bg-orange-50 p-2 text-orange-600">
              <Home size={22} />
            </div>
          </div>

          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            {stats.totalPortfolioProjects.toLocaleString("en-US")}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            Total database records
          </p>
        </div>

        {/* CUSTOMER INQUIRIES */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Customer Inquiries
            </span>

            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <MessageSquare size={22} />
            </div>
          </div>

          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            {stats.totalInquiries.toLocaleString("en-US")}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            Total database records
          </p>
        </div>

      </div>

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
                  New services, gallery items and inquiries will appear here.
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