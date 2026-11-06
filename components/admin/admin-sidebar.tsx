
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  LayoutDashboard,
  Home,
  Info,
  BriefcaseBusiness,
  Images,
  FileText,
  Star,
  CalendarDays,
  MessageSquare,
  Settings,
  Tags,
  LogOut,
  Loader2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const navigation = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Home Page", icon: Home },
  { label: "About Page", icon: Info },
  { label: "Services", icon: BriefcaseBusiness },
  { label: "Categories", icon: Tags },
  { label: "Gallery", icon: Images },
  { label: "Blog", icon: FileText },
  { label: "Reviews", icon: Star },
  { label: "Bookings", icon: CalendarDays },
  { label: "Inquiries", icon: MessageSquare },
  { label: "Settings", icon: Settings },
];

export default function AdminSidebar() {
  const router = useRouter();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);

      setLogoutError(
        error instanceof Error
          ? error.message
          : "Logout failed. Please try again."
      );

      setIsLoggingOut(false);
    }
  }

  return (
    <aside className="flex min-h-screen w-full shrink-0 flex-col bg-slate-950 px-4 py-5 text-white lg:w-64 lg:px-5 lg:py-6">

      {/* Logo */}
      <div className="mb-5">
        <h1 className="text-3xl font-bold">
          Rent<span className="text-blue-400">.lk</span>
        </h1>

        <p className="mt-1 text-xs text-slate-400">
          Administration Panel
        </p>
      </div>

      {/* Logout Button - Visible Near Logo */}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="mb-6 flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/20 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoggingOut ? (
          <>
            <Loader2 size={19} className="animate-spin" />
            <span>Logging out...</span>
          </>
        ) : (
          <>
            <LogOut size={19} />
            <span>Logout</span>
          </>
        )}
      </button>

      {/* Logout Error */}
      {logoutError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs leading-5 text-red-300"
        >
          {logoutError}
        </div>
      )}

      {/* Navigation Heading */}
      <p className="mb-3 hidden px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 lg:block">
        Main Menu
      </p>

      {/* Navigation */}
      <nav className="flex flex-wrap gap-2 pb-2 lg:block lg:space-y-1">

        {navigation.map((item) => {
          const Icon = item.icon;

          const content = (
            <>
              <Icon size={19} />
              <span>{item.label}</span>

              {!item.href && (
                <span className="ml-auto text-[10px] text-slate-500">
                  Soon
                </span>
              )}
            </>
          );

          const style =
            "flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm";

          if (item.href) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`${style} bg-blue-600 font-semibold text-white`}
              >
                {content}
              </Link>
            );
          }

          return (
            <div
              key={item.label}
              className={`${style} cursor-not-allowed text-slate-400`}
              title="Coming soon"
            >
              {content}
            </div>
          );
        })}

      </nav>

      {/* Admin Information */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-4 lg:mt-auto">
        <p className="text-sm font-semibold">
          Rent.lk Admin
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-400">
          Manage your rental business website from one place.
        </p>
      </div>

    </aside>
  );
}
