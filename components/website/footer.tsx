import Image from "next/image";
import Link from "next/link";
import { cacheTag } from "next/cache";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/prisma/site-settings";

type SocialIconName =
  "Facebook" | "Instagram" | "YouTube" | "LinkedIn" | "WhatsApp";

function SocialIcon({
  name,
  size = 21,
}: {
  name: SocialIconName;
  size?: number;
}) {
  const commonProps = {
    "aria-hidden": true as const,
    fill: "currentColor",
    height: size,
    viewBox: "0 0 24 24",
    width: size,
  };

  switch (name) {
    case "Facebook":
      return (
        <svg {...commonProps}>
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          {...commonProps}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect height="17" rx="5" width="17" x="3.5" y="3.5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.6" cy="6.7" fill="currentColor" r="1" stroke="none" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...commonProps}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...commonProps}>
          <path d="M5.2 7.7a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1a3.6 3.6 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1v6.6h-3.4v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6H9V9Z" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg {...commonProps}>
          <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.4l.4-.5c.1-.1.2-.2.2-.4.1-.1 0-.3 0-.4L9.8 8c-.2-.5-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4.5.2.9.3 1.2.4.5.1 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3Z" />
        </svg>
      );
  }
}

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const resourceLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-and-conditions" },
  { label: "Book a Rental", href: "/booking" },
];

async function getFooterData() {
  "use cache";

  cacheTag("site-settings");

  const settings = await getSiteSettings();

  return {
    settings,
    currentYear: new Date().getFullYear(),
  };
}

export default async function Footer() {
  const { settings, currentYear } = await getFooterData();

  const siteName = settings?.siteName || "Rent.lk";

  const tagline =
    settings?.tagline ||
    "Find reliable rental services for vehicles, properties, equipment, events, electronics and more.";

  const socialLinks = [
    { name: "Facebook" as const, url: settings?.facebookUrl },
    { name: "Instagram" as const, url: settings?.instagramUrl },
    { name: "YouTube" as const, url: settings?.youtubeUrl },
    { name: "LinkedIn" as const, url: settings?.linkedinUrl },
  ].filter((item) => item.url);

  const whatsappNumber = settings?.whatsappNumber?.replace(/[^0-9]/g, "");

  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;

  return (
    <footer className="relative overflow-hidden border-t border-blue-200 bg-[#e8f0fc] text-slate-700">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600" />

      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-[1536px] px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.85fr_1.15fr] lg:gap-14">
          {/* BRAND */}
          <div>
            <Link
              href="/"
              aria-label={`${siteName} home`}
              className="inline-flex min-h-12 items-center"
            >
              {settings?.logoUrl ? (
                <Image
                  src={settings.logoUrl}
                  alt={siteName}
                  width={180}
                  height={56}
                  unoptimized
                  className="h-12 w-auto max-w-[180px] object-contain"
                />
              ) : (
                <span className="text-3xl font-black tracking-tight text-slate-950">
                  {siteName}
                  <span className="text-blue-600">.</span>
                </span>
              )}
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
              {tagline}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-2">
              {[
                { title: "TRUSTED", description: "Rental platform" },
                { title: "DIRECT", description: "Customer enquiries" },
                { title: "LOCAL", description: "Sri Lankan support" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-blue-100 bg-blue-50/70 px-2 py-3"
                >
                  <p className="text-[10px] font-extrabold tracking-widest text-blue-700 sm:text-xs">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {(socialLinks.length > 0 || whatsappUrl) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-600/20"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    title="WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 hover:text-white"
                  >
                    <SocialIcon name="WhatsApp" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* USEFUL LINKS */}
          <nav aria-label="Useful links">
            <h2 className="mb-6 text-sm font-extrabold tracking-widest text-slate-950">
              EXPLORE
            </h2>

            <div className="mb-4 h-1 w-10 rounded-full bg-blue-600" />

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-blue-600"
                  >
                    <span className="h-1 w-1 rounded-full bg-blue-300 transition-all group-hover:h-1.5 group-hover:w-1.5 group-hover:bg-blue-600" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* RESOURCES */}
          <nav aria-label="Resources">
            <h2 className="mb-6 text-sm font-extrabold tracking-widest text-slate-950">
              RESOURCES
            </h2>

            <div className="mb-4 h-1 w-10 rounded-full bg-blue-600" />

            <ul className="space-y-4">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-blue-600"
                  >
                    <span className="h-1 w-1 rounded-full bg-blue-300 transition-all group-hover:h-1.5 group-hover:w-1.5 group-hover:bg-blue-600" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CONTACT */}
          <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 shadow-sm sm:p-7">
            <h2 className="text-sm font-extrabold tracking-widest text-slate-950">
              CONTACT US
            </h2>

            <div className="mb-6 mt-4 h-1 w-10 rounded-full bg-blue-600" />

            <ul className="space-y-5">
              {settings?.address && (
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <span className="pt-1 text-sm leading-6 text-slate-600">
                    {settings.address}
                  </span>
                </li>
              )}

              {settings?.contactPhone && (
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Phone size={19} aria-hidden="true" />
                  </span>
                  <a
                    href={`tel:${settings.contactPhone}`}
                    className="pt-2 text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {settings.contactPhone}
                  </a>
                </li>
              )}

              {settings?.contactEmail && (
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Mail size={19} aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="break-all pt-2 text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {settings.contactEmail}
                  </a>
                </li>
              )}
            </ul>

            <Link
              href="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
            >
              Get in touch
              <ArrowRight size={17} />
            </Link>
          </section>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="relative bg-slate-50/80">
        <div className="mx-auto flex max-w-[1536px] flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
          <p className="text-xs text-slate-500">
            © {currentYear} {siteName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {resourceLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-500 transition-colors hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/services"
              className="text-xs font-medium text-slate-500 transition-colors hover:text-blue-600"
            >
              All Rent Services
            </Link>
          </div>
        </div>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#20cf68] text-white shadow-xl shadow-emerald-900/20 transition-all duration-300 hover:scale-110 hover:bg-[#18b85b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:h-16 sm:w-16"
        >
          <SocialIcon name="WhatsApp" size={34} />
        </a>
      )}
    </footer>
  );
}
