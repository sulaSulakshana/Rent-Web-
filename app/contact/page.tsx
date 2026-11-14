
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Clock,
  Headphones,
} from "lucide-react";

import ContactForm from "./contact-form";
import { getSiteSettings } from "@/lib/prisma/site-settings";
import { getGoogleMapsEmbedUrl } from "@/lib/utils/google-maps";

export const metadata = {
  title: "Contact Us | Rent.lk",
  description: "Contact Rent.lk for rental service inquiries and assistance.",
};

export default async function ContactPage() {
  // Existing CMS settings and map URL logic remain unchanged.
  const settings = await getSiteSettings();

  const mapEmbedUrl = getGoogleMapsEmbedUrl(
    settings?.mapEmbedUrl,
    settings?.address
  );

  const whatsappNumber = settings?.whatsappNumber?.replace(/[^0-9]/g, "");
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : null;

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#071a36]">

        <Image
          src="/images/contact.jpg"
          alt="Contact the Rent.lk team"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#06152d]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06152d] via-[#08234b]/90 to-blue-900/50" />

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto grid min-h-[480px] max-w-7xl items-center gap-12 px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:grid-cols-[1.15fr_0.85fr]">

          <div className="max-w-3xl rent-fade-up">

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200 backdrop-blur">
              <Sparkles size={15} />
              We are here to help
            </div>

            <h1 className="mt-7 text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Let's make your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300">
                next rental easier.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/85 sm:text-lg">
              Have a question or looking for a rental service?
              Get in touch with our team. We are ready to help you
              find the right solution for your needs.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-blue-950/30 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Send an inquiry
                <ArrowRight size={18} />
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/20"
                >
                  <MessageCircle size={18} />
                  WhatsApp us
                </a>
              )}

            </div>
          </div>

          {/* HERO INFORMATION CARD */}
          <div className="relative hidden lg:block">

            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 to-cyan-400/10 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-950/30">
                <Headphones size={30} />
              </div>

              <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-300">
                Customer support
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight text-white">
                We're ready to listen and help.
              </h2>

              <p className="mt-4 text-sm leading-7 text-blue-100/80">
                Share your requirements with us. Our team will help
                you understand the available rental options and
                guide you through the process.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">

                <div className="flex items-center gap-3 text-sm font-semibold text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/15 text-cyan-300">
                    <MessageCircle size={18} />
                  </span>
                  Easy communication
                </div>

                <div className="flex items-center gap-3 text-sm font-semibold text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/15 text-cyan-300">
                    <Clock size={18} />
                  </span>
                  Helpful assistance
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT INFORMATION + FORM */}
      <section className="relative px-5 py-20 sm:px-8 sm:py-28">

        <div className="absolute left-0 top-20 -z-0 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute bottom-0 right-0 -z-0 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">
              <MessageCircle size={14} />
              Get in touch
            </div>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Let's start a
              <span className="text-blue-600"> conversation.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Whether you have a question, need more information,
              or want to discuss a rental requirement, we'd love
              to hear from you.
            </p>

          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">

            {/* LEFT CONTACT DETAILS */}
            <div className="space-y-7">

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">

                {/* PHONE */}
                <div className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Phone size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Call us
                    </p>

                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                      Phone
                    </h3>

                    {settings?.contactPhone ? (
                      <a
                        href={`tel:${settings.contactPhone}`}
                        className="mt-2 block break-words text-sm font-medium text-slate-600 transition hover:text-blue-700"
                      >
                        {settings.contactPhone}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm text-slate-500">
                        Contact number will be added soon.
                      </p>
                    )}
                  </div>

                </div>

                {/* EMAIL */}
                <div className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Mail size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Email us
                    </p>

                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                      Email
                    </h3>

                    {settings?.contactEmail ? (
                      <a
                        href={`mailto:${settings.contactEmail}`}
                        className="mt-2 block break-all text-sm font-medium text-slate-600 transition hover:text-blue-700"
                      >
                        {settings.contactEmail}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm text-slate-500">
                        Email address will be added soon.
                      </p>
                    )}
                  </div>

                </div>

                {/* LOCATION */}
                <div className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl sm:col-span-2 lg:col-span-1">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 transition group-hover:bg-cyan-600 group-hover:text-white">
                    <MapPin size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                      Visit us
                    </p>

                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                      Location
                    </h3>

                    {settings?.address ? (
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {settings.address}
                      </p>
                    ) : (
                      <p className="mt-2 text-sm text-slate-500">
                        Business address will be added soon.
                      </p>
                    )}
                  </div>

                </div>

              </div>

              {/* WHATSAPP CARD */}
              {whatsappUrl && (
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-green-700 p-7 text-white shadow-xl shadow-emerald-900/10">

                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />

                  <div className="relative">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                      <MessageCircle size={24} />
                    </div>

                    <h3 className="mt-5 text-xl font-black">
                      Prefer WhatsApp?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-emerald-50">
                      Connect with us directly through WhatsApp
                      for your rental inquiries.
                    </p>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-emerald-700 transition hover:-translate-y-1 hover:bg-emerald-50"
                    >
                      Chat on WhatsApp
                      <ArrowRight size={17} />
                    </a>

                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6">

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Send size={19} />
                  </div>

                  <h3 className="font-extrabold text-slate-900">
                    Have a rental requirement?
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Tell us what you need. We will help you explore
                  the services available through Rent.lk.
                </p>

                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 hover:text-blue-900"
                >
                  Explore our services
                  <ArrowRight size={16} />
                </Link>

              </div>

            </div>

            {/* RIGHT CONTACT FORM */}
            <div
              id="contact-form"
              className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.09)]"
            >

              <div className="relative overflow-hidden bg-gradient-to-br from-[#071a36] via-blue-900 to-blue-700 px-7 py-9 text-white sm:px-10">

                <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[30px] border-white/5" />

                <div className="relative">

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-100">
                    <Send size={13} />
                    Send an inquiry
                  </div>

                  <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
                    Send us a message
                  </h2>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-blue-100/85">
                    Fill in the details below and share your
                    requirements with our team.
                  </p>

                </div>
              </div>

              <div className="p-6 sm:p-10">
                <ContactForm />
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      {mapEmbedUrl && (
        <section className="bg-slate-50 px-5 py-20 sm:px-8">

          <div className="mx-auto max-w-7xl">

            <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">
                  <MapPin size={14} />
                  Find us
                </div>

                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Find our location.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                  Find our business location and get directions
                  using Google Maps.
                </p>
              </div>

              {settings?.address && (
                <div className="flex max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <MapPin size={19} className="mt-0.5 shrink-0 text-blue-600" />
                  <p className="text-sm leading-6 text-slate-600">
                    {settings.address}
                  </p>
                </div>
              )}

            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-2 shadow-[0_15px_50px_rgba(15,23,42,0.08)]">

              <iframe
                src={mapEmbedUrl}
                title="Rent.lk Business Location"
                width="100%"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="rounded-3xl"
              />

            </div>

          </div>
        </section>
      )}

      {/* BOTTOM CTA */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#071a36] via-blue-900 to-blue-700 px-7 py-12 text-white shadow-2xl shadow-blue-950/15 sm:px-12 sm:py-16">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-300">
                Your next rental starts here
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                Let's find the right solution together.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Explore our rental services and discover how
                Rent.lk can help with your requirements.
              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-extrabold text-blue-800 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore services
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Back to home
              </Link>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
