
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

import {
  LayoutDashboard,
  Home,
  BriefcaseBusiness,
  Images,
  FileText,
  Star,
  CalendarDays,
  MessageSquare,
  Settings,
  Bell,
  LogOut,
  Loader2,
  Menu,
  X,
  Tags,
  ChartNoAxesCombined,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

type AdminInfo = {
  fullName: string | null;
  email: string;
  role: string;
};

type NavigationItem = {
  label: string;
  icon: typeof LayoutDashboard;
  href?: string;
};

const navigation: NavigationItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin/dashboard",
  },
  {
    label: "Service Categories",
    icon: Tags,
    href: "/admin/dashboard/content/categories",
  },
  {
    label: "Home Page",
    icon: Home,
    href: "/admin/dashboard/content/pages",
  },
  {
    label: "Services",
    icon: BriefcaseBusiness,
    href: "/admin/dashboard/content/services",
  },
  {
    label: "Gallery",
    icon: Images,
    href: "/admin/dashboard/content/gallery",
  },
  {
    label: "Blog",
    icon: FileText,
    href: "/admin/dashboard/content/blog",
  },
  {
    label: "Reviews",
    icon: Star,
    href: "/admin/dashboard/content/testimonials",
  },
  {
    label: "Bookings",
    icon: CalendarDays,
    href: "/admin/dashboard/bookings",
  },
  {
    label: "Inquiries",
    icon: MessageSquare,
    href: "/admin/dashboard/inquiries",
  },
  {
    label: "Reports",
    icon: ChartNoAxesCombined,
    href: "/admin/dashboard/reports",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/admin/dashboard/settings",
  },
];

type AdminLayoutProps = {
  admin: AdminInfo;
  children: React.ReactNode;
};

export default function AdminLayout({
  admin,
  children,
}: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const adminName = admin.fullName?.trim() || "Administrator";

  const adminInitial =
    admin.fullName?.trim().charAt(0).toUpperCase() ||
    admin.email.charAt(0).toUpperCase();

  async function handleLogout() {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);

      setLogoutError(
        error instanceof Error
          ? error.message
          : "Logout failed. Please try again."
      );

      setIsLoggingOut(false);
    }
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  const pageTitle =
    pathname === "/admin/dashboard"
      ? "Dashboard Overview"
      : pathname.startsWith("/admin/dashboard/reports")
        ? "Reports & Exports"
        : pathname.startsWith("/admin/dashboard/inquiries")
          ? "Inquiry Management"
          : pathname.startsWith("/admin/dashboard/bookings")
            ? "Booking Management"
            : pathname.startsWith("/admin/dashboard/settings")
              ? "Website Settings"
              : pathname.startsWith("/admin/dashboard/content/categories")
                ? "Service Categories"
                : pathname.startsWith("/admin/dashboard/content/services")
                  ? "Services Management"
                  : pathname.startsWith("/admin/dashboard/content/gallery")
                    ? "Gallery Management"
                    : pathname.startsWith("/admin/dashboard/content/testimonials")
                      ? "Reviews Management"
                      : pathname.startsWith("/admin/dashboard/content/blog")
                        ? "Blog Management"
                        : pathname.startsWith("/admin/dashboard/content/pages")
                          ? "Website Pages"
                          : "Admin Management";

  function Sidebar({ mobile = false }: { mobile?: boolean }) {
    return (
      <aside
        id={mobile ? "mobile-admin-sidebar" : "desktop-admin-sidebar"}
        className={
          mobile
            ? "fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col overflow-y-auto bg-slate-950 px-5 py-6 text-white shadow-2xl lg:hidden"
            : "hidden min-h-screen w-64 shrink-0 flex-col bg-slate-950 px-5 py-6 text-white lg:flex"
        }
      >
        {/* Logo */}
        <div className="mb-7 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Rent<span className="text-blue-400">.lk</span>
            </h1>

            <p className="mt-1 text-xs text-slate-400">
              Administration Panel
            </p>
          </div>

          {mobile && (
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="mb-5 flex min-h-12 w-full items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-60"
        >
          {isLoggingOut ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Logging out...
            </>
          ) : (
            <>
              <LogOut size={19} />
              Logout
            </>
          )}
        </button>

        {logoutError && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300"
          >
            {logoutError}
          </p>
        )}

        {/* Navigation */}
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive = item.href
              ? item.href === "/admin/dashboard"
                ? pathname === item.href
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`)
              : false;

            if (!item.href) {
              return (
                <div
                  key={item.label}
                  title="Available in a future development step"
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500"
                >
                  <Icon size={19} />

                  <span>{item.label}</span>

                  <span className="ml-auto text-[10px] text-slate-600">
                    Soon
                  </span>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMobileMenu}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  isActive
                    ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/30"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />

                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Admin Profile */}
        <div className="mt-auto rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm font-semibold">{adminName}</p>

          <p className="mt-1 break-all text-xs text-slate-400">
            {admin.email}
          </p>

          <p className="mt-2 text-xs font-medium text-blue-400">
            {admin.role}
          </p>
        </div>
      </aside>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 lg:flex">
      <Sidebar />

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 h-full w-full bg-slate-950/60"
          />

          <Sidebar mobile />
        </div>
      )}

      <section className="min-w-0 flex-1">
        {/* Header */}
        <header className="flex min-h-20 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-admin-sidebar"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">
                RENT.LK / ADMIN
              </p>

              <h2 className="mt-1 truncate text-xl font-bold text-slate-900 sm:text-2xl">
                {pageTitle}
              </h2>
            </div>
          </div>

          {/* Header Right */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Notifications"
              title="Notifications coming soon"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            >
              <Bell size={19} />
            </button>

            <div className="hidden items-center gap-3 rounded-xl bg-slate-50 px-3 py-2 sm:flex">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                {adminInitial}
              </div>

              <div className="min-w-0">
                <p className="max-w-40 truncate text-sm font-semibold text-slate-800">
                  {adminName}
                </p>

                <p className="max-w-40 truncate text-xs text-slate-500">
                  {admin.email}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-8">{children}</div>
      </section>
    </main>
  );
}
