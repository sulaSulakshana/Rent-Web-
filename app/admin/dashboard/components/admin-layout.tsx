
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
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
  { label: "Service Categories", icon: Tags, href: "/admin/dashboard/content/categories" },
  { label: "Home Page", icon: Home, href: "/admin/dashboard/content/pages" },
  { label: "Services", icon: BriefcaseBusiness, href: "/admin/dashboard/content/services" },
  { label: "Gallery", icon: Images, href: "/admin/dashboard/content/gallery" },
  { label: "Blog", icon: FileText, href: "/admin/dashboard/content/blog" },
  { label: "Reviews", icon: Star, href: "/admin/dashboard/content/testimonials" },
  { label: "Bookings", icon: CalendarDays, href: "/admin/dashboard/bookings" },
  { label: "Inquiries", icon: MessageSquare, href: "/admin/dashboard/inquiries" },
  { label: "Reports", icon: ChartNoAxesCombined, href: "/admin/dashboard/reports" },
  { label: "Settings", icon: Settings, href: "/admin/dashboard/settings" },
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

  function getPageTitle() {
    if (pathname === "/admin/dashboard") return "Dashboard";
    if (pathname.startsWith("/admin/dashboard/content/categories")) {
      return "Service Categories";
    }
    if (pathname.startsWith("/admin/dashboard/content/pages")) return "Home Page";
    if (pathname.startsWith("/admin/dashboard/content/services")) return "Services";
    if (pathname.startsWith("/admin/dashboard/content/gallery")) return "Gallery";
    if (pathname.startsWith("/admin/dashboard/content/blog")) return "Blog";
    if (pathname.startsWith("/admin/dashboard/content/testimonials")) return "Reviews";
    if (pathname.startsWith("/admin/dashboard/bookings")) return "Bookings";
    if (pathname.startsWith("/admin/dashboard/inquiries")) return "Inquiries";
    if (pathname.startsWith("/admin/dashboard/reports")) return "Reports";
    if (pathname.startsWith("/admin/dashboard/settings")) return "Settings";
    return "Admin";
  }

  function getPageDescription() {
    if (pathname === "/admin/dashboard") {
      return "Overview of your website, bookings and customer inquiries.";
    }
    if (pathname.startsWith("/admin/dashboard/content/categories")) {
      return "Manage your rental service categories.";
    }
    if (pathname.startsWith("/admin/dashboard/content/pages")) {
      return "Manage your website pages and content.";
    }
    if (pathname.startsWith("/admin/dashboard/content/services")) {
      return "Create, update and manage all rental services.";
    }
    if (pathname.startsWith("/admin/dashboard/content/gallery")) {
      return "Manage rental photos and gallery images for your website.";
    }
    if (pathname.startsWith("/admin/dashboard/content/blog")) {
      return "Manage blog categories and website news articles.";
    }
    if (pathname.startsWith("/admin/dashboard/content/testimonials")) {
      return "Manage customer reviews and testimonials.";
    }
    if (pathname.startsWith("/admin/dashboard/bookings")) {
      return "View and manage customer rental booking requests.";
    }
    if (pathname.startsWith("/admin/dashboard/inquiries")) {
      return "View and manage customer inquiries.";
    }
    if (pathname.startsWith("/admin/dashboard/reports")) {
      return "Download booking and inquiry reports as PDF files.";
    }
    if (pathname.startsWith("/admin/dashboard/settings")) {
      return "Manage your website and administrator settings.";
    }
    return "Manage your Rent.lk administration panel.";
  }

  function Sidebar({ mobile = false }: { mobile?: boolean }) {
    return (
      <aside
        id={mobile ? "mobile-admin-sidebar" : "desktop-admin-sidebar"}
        className={
          mobile
            ? "fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col overflow-y-auto border-r border-white/10 bg-[#0B1F3A] px-5 py-6 text-white shadow-2xl lg:hidden"
            : "fixed inset-y-0 left-0 z-30 hidden h-screen w-64 flex-col overflow-y-auto border-r border-white/10 bg-[#0B1F3A] px-5 py-6 text-white shadow-xl lg:flex"
        }
      >
        {/* Logo */}
        <div className="mb-8 flex items-start justify-between border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Rent<span className="text-cyan-400">.lk</span>
            </h1>

            <p className="mt-1 text-xs font-medium tracking-wide text-slate-400">
              Administration Panel
            </p>
          </div>

          {mobile && (
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          Main Navigation
        </div>

        <nav className="space-y-1.5">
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
                  <span className="ml-auto text-[10px] text-slate-500">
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
                className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-blue-500 font-bold text-white shadow-lg shadow-blue-950/30 ring-1 ring-blue-400/30"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  size={19}
                  className={`shrink-0 transition ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-cyan-300"
                  }`}
                />

                <span>{item.label}</span>

                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.8)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto space-y-3 border-t border-white/10 pt-6">
          {logoutError && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs text-red-300"
            >
              {logoutError}
            </p>
          )}

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-red-400/30 hover:bg-red-500/15 hover:text-red-300 disabled:opacity-60"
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

          <p className="text-center text-[10px] font-medium tracking-wider text-slate-500">
            RENT.LK ADMIN PANEL
          </p>
        </div>
      </aside>
    );
  }

  return (
    <main className="admin-shell h-screen overflow-hidden bg-[#f5f8ff] lg:flex">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 h-full w-full bg-slate-950/60 backdrop-blur-sm"
          />

          <Sidebar mobile />
        </div>
      )}

      {/* Main Content Area */}
      <section className="relative flex h-screen min-w-0 flex-1 flex-col overflow-hidden lg:ml-64">
        {/* Header */}
        <header className="relative z-20 flex min-h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3 py-3 shadow-[0_4px_20px_rgba(15,23,42,0.03)] backdrop-blur-xl sm:min-h-20 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-admin-sidebar"
              className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div className="min-w-0">
              <p className="admin-page-title truncate text-2xl font-bold text-slate-900">
                {getPageTitle()}
              </p>
              <p className="hidden truncate text-sm text-slate-500 sm:block">
                {getPageDescription()}
              </p>
            </div>
          </div>

          {/* Header Right */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Notifications"
              title="Notifications coming soon"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            >
              <Bell size={19} />
            </button>

            <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 sm:flex">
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

        {/* Page Content - Only This Area Scrolls */}
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-3 sm:p-8">
          {children}
        </div>
      </section>
    </main>
  );
}
