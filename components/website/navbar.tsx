
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blog", href: "/blog" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

type NavbarProps = {
  siteName?: string | null;
  logoUrl?: string | null;
};

export default function Navbar({
  siteName = "Rent.lk",
  logoUrl = null,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  const brand = logoUrl ? (
    <img
      src={logoUrl}
      alt={`${siteName || "Rent.lk"} logo`}
      className="h-10 w-auto max-w-[180px] object-contain"
    />
  ) : (
    <span className="text-2xl font-black tracking-tight text-white">
      {siteName || "Rent.lk"}
      <span className="text-amber-400">.</span>
    </span>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-transparent shadow-none backdrop-blur-none">

      {/* MAIN NAVIGATION */}
      <nav className="relative mx-auto flex min-h-[84px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6">

        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={() => setMenuOpen(false)}
          aria-label="Go to homepage"
        >
          {brand}
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-black/25 p-1.5 shadow-inner backdrop-blur-md lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-white/85 transition duration-200 hover:bg-violet-500 hover:text-white xl:px-4"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP BOOKING BUTTON */}
        <div className="hidden shrink-0 md:block">
          <Link
            href="/booking"
            className="group inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-md shadow-amber-400/20 transition duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-lg"
          >
            Book Now
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:border-violet-300 hover:bg-violet-500 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#171411] shadow-lg md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">

            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 font-semibold text-white/85 transition hover:bg-violet-500/20 hover:text-white"
                >
                  {link.name}
                  <ArrowRight size={16} className="text-white/45" />
                </Link>
              ))}
            </div>

            <div className="mt-5 border-t border-white/10 pt-5">
              <Link
                href="/booking"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-4 font-bold text-slate-950 shadow-md transition hover:bg-amber-300"
              >
                Book Now
                <ArrowRight size={18} />
              </Link>

              <p className="mt-4 text-center text-xs text-white/45">
                Find what you need. Rent your way.
              </p>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
