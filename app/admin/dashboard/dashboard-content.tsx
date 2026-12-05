"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  FileText,
  Images,
  LayoutDashboard,
  MessageSquare,
  Tags,
} from "lucide-react";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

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
  recentActivity: {
    bookings: Array<{ id: string; customerName: string; createdAt: Date }>;
    inquiries: Array<{ id: string; name: string; createdAt: Date }>;
  };
};

function StatCard({
  title,
  value,
  icon: Icon,
  iconStyle,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  iconStyle: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {value.toLocaleString("en-US")}
          </p>
        </div>
        <div className={`rounded-xl p-2.5 ${iconStyle}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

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
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-4 text-center">
      <p className="text-xs font-semibold text-slate-500">{title}</p>
      <p className={`mt-2 text-2xl font-extrabold ${color}`}>
        {value.toLocaleString("en-US")}
      </p>
    </div>
  );
}

type PieDatum = {
  name: string;
  value: number;
  color: string;
};

function StatusPieChart({
  title,
  description,
  data,
  compact = false,
}: {
  title: string;
  description: string;
  data: PieDatum[];
  compact?: boolean;
}) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section
      className={
        compact
          ? "min-w-0"
          : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      }
    >
      <div>
        <h2 className="font-extrabold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>

      <div
        className={
          compact
            ? "mt-3 grid grid-cols-1 items-center gap-3 sm:grid-cols-[minmax(118px,140px)_minmax(110px,1fr)]"
            : "mt-3 grid items-center gap-3 sm:grid-cols-[180px_1fr]"
        }
      >
        <div className="relative h-44 min-w-0">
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
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {data.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[10px] text-slate-500">Total</span>
                <span className="text-xl font-extrabold text-slate-900">{total}</span>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-xs text-slate-500">
              No records
            </div>
          )}
        </div>

        <ul className="space-y-2">
          {data.map((item) => {
            const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0;
            return (
              <li key={item.name} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="text-xs font-bold text-slate-800">
                  {item.value} <span className="ml-1 text-slate-400">{percentage}%</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function DashboardContent({
  admin,
  stats,
  monthlyAnalytics,
  recentActivity,
}: DashboardContentProps) {
  const adminName = admin.fullName?.trim() || "Super Admin";
  const bookingStatusData: PieDatum[] = [
    { name: "Pending", value: stats.bookingCounts.pending, color: "#f59e0b" },
    { name: "Confirmed", value: stats.bookingCounts.confirmed, color: "#22c55e" },
    { name: "Rejected", value: stats.bookingCounts.rejected, color: "#ef4444" },
    { name: "Cancelled", value: stats.bookingCounts.cancelled, color: "#94a3b8" },
    { name: "Completed", value: stats.bookingCounts.completed, color: "#3b82f6" },
  ];

  const quickActions = [
    {
      href: "/admin/dashboard/content/categories",
      icon: Tags,
      title: "Manage Categories",
      text: "Add, edit and manage categories",
      color: "bg-blue-50 text-blue-600",
    },
    {
      href: "/admin/dashboard/bookings",
      icon: CalendarCheck,
      title: "Manage Bookings",
      text: "View and manage bookings",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      href: "/admin/dashboard/inquiries",
      icon: MessageSquare,
      title: "Manage Inquiries",
      text: "View customer messages",
      color: "bg-violet-50 text-violet-600",
    },
    {
      href: "/admin/dashboard",
      icon: LayoutDashboard,
      title: "Dashboard",
      text: "View dashboard overview",
      color: "bg-cyan-50 text-cyan-600",
    },
  ];

  return (
    <div className="mx-auto max-w-[1380px] space-y-5">
      <section className="relative isolate min-h-[205px] overflow-hidden rounded-[18px] bg-gradient-to-r from-[#1677d2] via-[#1e66bb] to-[#0d9a7d] text-white shadow-sm">
        <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
          <Image
            src="/images/login.webp"
            alt=""
            fill
            priority
            sizes="55vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1b63b5] via-[#1b63b5]/20 to-transparent" />
        </div>
        <div className="absolute -left-20 top-8 h-52 w-52 rounded-full border-[38px] border-white/10" />
        <div className="relative max-w-xl px-4 py-7 sm:px-9 sm:py-8">
          <p className="text-sm font-medium text-blue-100">Welcome to Rent.lk</p>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Hello, {adminName}!
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-blue-50/90">
            Manage website content, rental services, gallery images, bookings and customer inquiries from your dashboard.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-400"
          >
            Go to Website <ChevronRight size={15} />
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-3 border-l-4 border-blue-600 pl-3 text-sm font-extrabold text-slate-900">
          Quick Actions
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${action.color}`}>
                <action.icon size={21} />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-900">{action.title}</h3>
                <p className="mt-1 truncate text-[11px] text-slate-500">{action.text}</p>
              </div>
              <ChevronRight size={16} className="ml-auto shrink-0 text-slate-300 group-hover:text-blue-600" />
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 border-l-4 border-blue-600 pl-3 text-sm font-extrabold text-slate-900">
          Website Statistics
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Services" value={stats.totalServices} icon={BriefcaseBusiness} iconStyle="bg-blue-50 text-blue-600" />
          <StatCard title="Gallery Images" value={stats.totalGalleryImages} icon={Images} iconStyle="bg-emerald-50 text-emerald-600" />
          <StatCard title="Blog Posts" value={stats.totalBlogPosts} icon={FileText} iconStyle="bg-violet-50 text-violet-600" />
          <StatCard title="Customer Inquiries" value={stats.totalInquiries} icon={MessageSquare} iconStyle="bg-cyan-50 text-cyan-600" />
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1fr_1fr_0.9fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <StatusPieChart
            title="Booking Analytics"
            description="Rental booking status overview"
            data={bookingStatusData}
          />
        </section>

        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900">Booking Trend</h2>
              <p className="mt-1 text-xs text-slate-500">
                Monthly booking overview
              </p>
            </div>
            <span className="rounded-full bg-slate-50 px-3 py-1 text-[10px] text-slate-500">
              Last 6 Months
            </span>
          </div>

          <div className="mt-4 h-52 min-w-0 sm:h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={monthlyAnalytics}
                margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 9, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />
                <YAxis
                  tick={{ fontSize: 9, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                  domain={[0, "dataMax + 1"]}
                />
                <Tooltip
                  cursor={{ stroke: "#bfdbfe", strokeWidth: 1 }}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 3, fill: "#2563eb" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="grid gap-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-extrabold text-slate-900">Inquiry Analytics</h2>
            <p className="mt-1 text-xs text-slate-500">Current inquiry status overview</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <StatusCard title="New" value={stats.inquiryCounts.new} color="text-blue-600" />
              <StatusCard title="In Progress" value={stats.inquiryCounts.inProgress} color="text-amber-600" />
              <StatusCard title="Responded" value={stats.inquiryCounts.responded} color="text-green-600" />
              <StatusCard title="Closed" value={stats.inquiryCounts.closed} color="text-slate-600" />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-extrabold text-slate-900">Business Overview</h2>
                <p className="mt-1 text-xs text-slate-500">Current booking and inquiry workload</p>
              </div>
              <Link href="/admin/dashboard/reports" className="text-xs font-bold text-blue-600">This Year</Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <CalendarCheck size={15} className="text-blue-600" /> Pending Bookings
                </div>
                <p className="mt-3 text-2xl font-extrabold text-slate-900">{stats.bookingCounts.pending}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <CheckCircle2 size={15} className="text-emerald-500" /> Confirmed
                </div>
                <p className="mt-3 text-2xl font-extrabold text-slate-900">{stats.bookingCounts.confirmed}</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-1">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-slate-900">Recent Activity</h2>
            <Link href="/admin/dashboard/bookings" className="text-xs font-bold text-blue-600">View All</Link>
          </div>
          <div className="mt-4 space-y-3">
            {recentActivity.bookings.slice(0, 2).map((booking) => (
              <div key={booking.id} className="flex flex-col items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={17} />
                </div>
                <p className="min-w-0 text-xs font-bold text-slate-700 sm:flex-1 sm:truncate">
                  New booking received - {booking.customerName}
                </p>
                <span className="whitespace-nowrap pl-11 text-[10px] text-slate-400 sm:pl-0">
                  {new Date(booking.createdAt).toLocaleDateString("en-LK")}
                </span>
              </div>
            ))}
            {recentActivity.inquiries.slice(0, 2).map((inquiry) => (
              <div key={inquiry.id} className="flex flex-col items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <MessageSquare size={17} />
                </div>
                <p className="min-w-0 text-xs font-bold text-slate-700 sm:flex-1 sm:truncate">
                  New inquiry from {inquiry.name}
                </p>
                <span className="whitespace-nowrap pl-11 text-[10px] text-slate-400 sm:pl-0">
                  {new Date(inquiry.createdAt).toLocaleDateString("en-LK")}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
