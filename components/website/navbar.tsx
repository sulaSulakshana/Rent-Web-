"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

type NavbarProps = {
  siteName: string;
  logoUrl: string | null;
};

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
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
  const isHeroPage = pathname === "/" || pathname === "/about";
  const isHomePage = pathname === "/";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHomeHref, setActiveHomeHref] = useState("/");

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
      let activeSection = sections[0];

      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= marker) {
          activeSection = section;
        } else {
          break;
        }
      }

      if (activeSection) {
        setActiveHomeHref(activeSection.href);
      }
    };

    let frame = 0;
    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveLink);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isHomePage]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    const initialScrollFrame = window.requestAnimationFrame(handleScroll);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialScrollFrame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const isActive = (href: string) => {
    if (isHomePage) return activeHomeHref === href;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const isHeroOverlay = isHeroPage && !isScrolled;
  const getLinkHref = (href: string) => {
    const sectionId = isHomePage ? homeSectionIds[href] : undefined;
    return sectionId ? `/#${sectionId}` : href;
  };

  return (
    <header
      data-home-overlay={isHeroOverlay ? "true" : undefined}
      style={
        isHomePage
          ? {
              backgroundColor: "transparent",
              backdropFilter: "none",
              WebkitBackdropFilter: "none",
            }
          : undefined
      }
      className={`${
        isHomePage
          ? "fixed inset-x-0 top-0 z-50 w-full bg-transparent px-3 pt-3 sm:px-5 sm:pt-4"
          : isHeroPage
            ? `fixed inset-x-0 top-0 z-50 w-full px-3 pt-3 transition-colors sm:px-5 sm:pt-4 ${
                isScrolled ? "bg-white/95 backdrop-blur-xl" : "bg-transparent"
              }`
            : "sticky top-0 z-50 w-full bg-white/95 px-3 pt-3 backdrop-blur-xl sm:px-5 sm:pt-4"
      }`}
    >
      <div
        className={`mx-auto max-w-[1500px] overflow-hidden ${
          isHomePage
            ? ""
            : isHeroPage
              ? `rounded-2xl ${
                  isScrolled
                    ? "bg-white shadow-[0_8px_35px_rgba(15,23,42,0.06)]"
                    : "bg-transparent"
                }`
              : "rounded-2xl bg-white shadow-[0_8px_35px_rgba(15,23,42,0.06)]"
        }`}
      >
        {/* MAIN NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className={`flex min-h-[76px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 ${
            isHeroOverlay ? "text-white" : ""
          }`}
        >
          {/* LOGO */}
          <Link
            href="/"
            aria-label={`${siteName} home`}
            className="group flex min-w-0 shrink-0 items-center gap-2"
          >
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={siteName}
                width={180}
                height={58}
                priority
                unoptimized
                className="h-11 w-auto max-w-[170px] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12"
              />
            ) : (
              <span
                className={`text-2xl font-black tracking-tight sm:text-3xl ${
                  isHeroOverlay ? "text-white" : "text-slate-900"
                }`}
              >
                {siteName}
                <span className="text-blue-600">.</span>
              </span>
            )}
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={getLinkHref(link.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-xl px-4 py-3 text-[13px] font-bold transition-all duration-200 ${
                    active
                      ? isHeroOverlay
                        ? "bg-white/15 text-white"
                        : "bg-blue-50 text-blue-700"
                      : isHeroOverlay
                        ? "text-white/90 hover:bg-white/10 hover:text-white"
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                  }`}
                >
                  {link.label}

                  {active && (
                    <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-600" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* DESKTOP BOOKING BUTTON */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href="/booking"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-blue-600/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20"
            >
              Book a Rental
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <Link
              href="/booking"
              className="hidden rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-blue-700 sm:inline-flex"
            >
              Book Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((previous) => !previous)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                isHeroOverlay
                  ? "bg-white/15 text-white hover:bg-white/25"
                  : "bg-slate-50 text-slate-800 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`grid transition-all duration-300 xl:hidden ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`space-y-2 px-4 pb-5 pt-4 sm:px-6 ${
                isHeroOverlay ? "bg-slate-950/95" : "bg-white"
              }`}
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={getLinkHref(link.href)}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold transition ${
                      active
                        ? isHeroOverlay
                          ? "bg-white/15 text-white"
                          : "bg-blue-50 text-blue-700"
                        : isHeroOverlay
                          ? "text-white/90 hover:bg-white/10 hover:text-white"
                          : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                    }`}
                  >
                    {link.label}

                    {active && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}
                  </Link>
                );
              })}

              {/* MOBILE BOOKING BUTTON */}
              <Link
                href="/booking"
                className="group flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-extrabold text-white shadow-md shadow-blue-600/15 transition hover:bg-blue-700"
              >
                Book a Rental
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
