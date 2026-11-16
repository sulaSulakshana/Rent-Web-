
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useSiteTheme } from "@/components/website/site-theme-provider";

type NavbarProps = {
  siteName: string;
  logoUrl: string | null;
};

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const homeSectionIds: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/services": "services",
  "/gallery": "gallery",
  "/contact": "contact",
};

export default function Navbar({ siteName, logoUrl }: NavbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useSiteTheme();
  const isHomePage = pathname === "/";

  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHomeHref, setActiveHomeHref] = useState("/");

  // Wait until the component mounts before showing the saved theme.
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHomePage) return;

    const sections = Object.entries(homeSectionIds)
      .map(([href, id]) => ({
        href,
        element: document.getElementById(id),
      }))
      .filter(
        (section): section is { href: string; element: HTMLElement } =>
          section.element instanceof HTMLElement
      )
      .sort((first, second) =>
        first.element.compareDocumentPosition(second.element) &
        Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1
      );

    const updateActiveLink = () => {
      const marker = window.innerHeight * 0.35;
      let activeHref = "/";

      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= marker) {
          activeHref = section.href;
        } else {
          break;
        }
      }

      setActiveHomeHref(activeHref);
    };

    let frame = 0;

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveLink);
    };

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isHomePage]);

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  const isActive = (href: string) => {
    if (isHomePage) return activeHomeHref === href;

    if (href === "/contact" && pathname === "/contact") {
      return false;
    }

    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getLinkHref = (href: string) => {
    const sectionId = isHomePage ? homeSectionIds[href] : undefined;
    return sectionId ? `/#${sectionId}` : href;
  };

  return (
    <header className="sticky top-0 z-50 -mb-20 w-full bg-transparent">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto grid h-20 w-full max-w-[1600px] grid-cols-[1fr_auto] items-center gap-3 px-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8"
      >
        {/* LOGO */}
        <Link
          href="/"
          aria-label={`${siteName} home`}
          className="group flex h-12 w-fit items-center justify-self-start rounded-xl px-2 transition-all duration-300 hover:scale-105"
        >
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName}
              width={180}
              height={60}
              priority
              unoptimized
              className="h-10 w-auto max-w-[155px] object-contain sm:max-w-[180px]"
            />
          ) : (
            <span className="px-3 text-2xl font-black tracking-tight text-slate-900">
              {siteName}
              <span className="text-blue-600">.</span>
            </span>
          )}
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden h-10 items-center gap-1 rounded-full border border-blue-100 bg-white/95 p-1 shadow-[0_8px_24px_rgba(15,23,42,0.10)] lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={getLinkHref(link.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-8 items-center justify-center rounded-full px-3 text-[13px] font-semibold transition-all duration-300 xl:px-4 ${
                  active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                    : "text-slate-700 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          {/* THEME TOGGLE */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
            title={
              !mounted
                ? "Toggle theme"
                : theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {!mounted ? (
              <Moon size={17} />
            ) : theme === "dark" ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>

          {/* BOOKING BUTTON */}
          <Link
            href="/booking"
            className="group hidden h-10 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 text-sm font-bold text-white shadow-md shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-900/30 active:scale-95 sm:inline-flex"
          >
            Book a Rental
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-all duration-300 hover:bg-blue-600 hover:text-white lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="rent-mobile-menu"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={22} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          id="rent-mobile-menu"
          aria-hidden={!mobileMenuOpen}
          className={`absolute left-3 right-3 top-[calc(100%-2px)] z-50 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl shadow-blue-950/10 transition-all duration-300 lg:hidden sm:left-6 sm:right-6 ${
            mobileMenuOpen
              ? "visible max-h-[520px] translate-y-0 opacity-100"
              : "invisible max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 p-4 sm:p-5">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={getLinkHref(link.href)}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "text-slate-700 hover:translate-x-1 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                </Link>
              );
            })}

            <Link
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="group mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 text-sm font-bold text-white shadow-md shadow-blue-900/20 transition-all duration-300 hover:bg-blue-700 active:scale-95"
            >
              Book a Rental
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <p className="pt-2 text-center text-[10px] font-bold tracking-[0.25em] text-slate-400">
              RENT SMART. LIVE BETTER.
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
