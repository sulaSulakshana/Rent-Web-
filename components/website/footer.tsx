
import Link from "next/link";
import { cacheTag } from "next/cache";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getSiteSettings } from "@/lib/prisma/site-settings";

// ==========================================
// FOOTER NAVIGATION LINKS
// ==========================================

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact Us", href: "/contact" },
];

// ==========================================
// FOOTER DATA
// ==========================================

async function getFooterData() {
  "use cache";

  cacheTag("site-settings");

  const settings = await getSiteSettings();

  return {
    settings,
    currentYear: new Date().getFullYear(),
  };
}

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default async function Footer() {
  const { settings, currentYear } = await getFooterData();

  const siteName = settings?.siteName || "Rent.lk";

  const tagline =
    settings?.tagline ||
    "Your trusted partner for reliable rental services.";

  const socialLinks = [
    {
      name: "Facebook",
      label: "f",
      url: settings?.facebookUrl,
    },
    {
      name: "Instagram",
      label: "ig",
      url: settings?.instagramUrl,
    },
    {
      name: "YouTube",
      label: "yt",
      url: settings?.youtubeUrl,
    },
    {
      name: "LinkedIn",
      label: "in",
      url: settings?.linkedinUrl,
    },
  ].filter((item) => item.url);

  const whatsappNumber = settings?.whatsappNumber?.replace(
    /[^0-9]/g,
    ""
  );

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : null;

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div>
            <Link
              href="/"
              className="inline-block text-3xl font-extrabold tracking-tight"
            >
              <span className="text-white">
                {siteName.split(".")[0]}
              </span>
              <span className="text-blue-400">
                .{siteName.split(".").slice(1).join(".") || "lk"}
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              {tagline}
            </p>

            {/* Social Media */}
            {socialLinks.length > 0 && (
              <div className="mt-7">
                <p className="mb-4 text-sm font-semibold text-white">
                  Follow Us
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-sm font-bold text-slate-300 transition-all duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Contact Information
            </h3>

            <ul className="space-y-5">
              {settings?.contactEmail && (
                <li className="flex items-start gap-3">
                  <Mail
                    size={19}
                    className="mt-1 shrink-0 text-blue-400"
                  />

                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="break-all text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {settings.contactEmail}
                  </a>
                </li>
              )}

              {settings?.contactPhone && (
                <li className="flex items-start gap-3">
                  <Phone
                    size={19}
                    className="mt-1 shrink-0 text-blue-400"
                  />

                  <a
                    href={`tel:${settings.contactPhone}`}
                    className="text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {settings.contactPhone}
                  </a>
                </li>
              )}

              {settings?.address && (
                <li className="flex items-start gap-3">
                  <MapPin
                    size={19}
                    className="mt-1 shrink-0 text-blue-400"
                  />

                  <span className="text-sm leading-6 text-slate-400">
                    {settings.address}
                  </span>
                </li>
              )}
            </ul>
          </div>

          {/* WhatsApp */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Need Assistance?
            </h3>

            <p className="mb-6 text-sm leading-7 text-slate-400">
              Have questions about our rental services? Contact our team
              and we will be happy to help you.
            </p>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-900/30"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowRight size={16} />
              </a>
            )}

            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
            >
              Contact Us
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row sm:text-left lg:px-8">
          <p className="text-xs text-slate-500">
            © {currentYear} {siteName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-xs text-slate-500 transition-colors hover:text-blue-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-xs text-slate-500 transition-colors hover:text-blue-400"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
