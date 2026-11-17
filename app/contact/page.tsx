import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import ContactForm from "./contact-form";
import { getSiteSettings } from "@/lib/prisma/site-settings";
import { getGoogleMapsEmbedUrl } from "@/lib/utils/google-maps";

export const metadata = {
  title: "Contact Us | Rent.lk",
  description: "Contact Rent.lk for rental service inquiries and assistance.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const mapEmbedUrl = getGoogleMapsEmbedUrl(
    settings?.mapEmbedUrl,
    settings?.address,
  );
  const whatsappNumber = settings?.whatsappNumber?.replace(/[^0-9]/g, "");
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : null;

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <Image
          src="/images/about%20us.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-blue-950/25" />

        <div className="relative mx-auto flex min-h-[280px] max-w-7xl items-end px-5 pb-10 pt-28 sm:min-h-[320px] sm:px-8 sm:pb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
              We&apos;re here to help
            </p>
            <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
              Contact
            </h1>
            <p className="mt-3 text-sm text-slate-200 sm:text-base">
              Contact our team for rental information.
            </p>
            <Link
              href="#contact-form"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-500"
            >
              Contact us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="contact-details"
        className="bg-slate-50 px-5 py-8 sm:px-8 sm:py-12"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] sm:p-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                Get in touch
              </p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">
                Contact Rent
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Choose the easiest way to reach our team. We&apos;re happy to
                help you find the right rental.
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <MapPin size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Visit us</p>
                    <p className="break-words text-sm font-semibold text-slate-900">
                      {settings?.address || "Business address will be added soon."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Phone size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Call us</p>
                    {settings?.contactPhone ? (
                      <a
                        href={`tel:${settings.contactPhone}`}
                        className="text-sm font-semibold text-slate-900 transition hover:text-blue-700"
                      >
                        {settings.contactPhone}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-900">
                        Contact number will be added soon.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Mail size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Email us</p>
                    {settings?.contactEmail ? (
                      <a
                        href={`mailto:${settings.contactEmail}`}
                        className="break-all text-sm font-semibold text-slate-900 transition hover:text-blue-700"
                      >
                        {settings.contactEmail}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-900">
                        Email address will be added soon.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle size={17} />
                  Chat with us on WhatsApp
                  <ArrowRight size={15} />
                </a>
              )}
            </section>

            {mapEmbedUrl && (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between px-3 py-2">
                  <h2 className="text-sm font-bold text-slate-900">
                    Find our location
                  </h2>
                  <a
                    href={mapEmbedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-blue-700 hover:text-blue-900"
                  >
                    Our location
                  </a>
                </div>
                <iframe
                  src={mapEmbedUrl}
                  title="Rent.lk Business Location"
                  width="100%"
                  height="240"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="rounded-xl"
                />
              </section>
            )}
          </div>

          <section
            id="contact-form"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] sm:p-7"
          >
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
              Send a message
            </p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">
              Tell us what you&apos;re looking for.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Fill in the details below and WhatsApp will open with your
              message ready to send.
            </p>
            <ContactForm />
          </section>
        </div>
      </section>
    </main>
  );
}
