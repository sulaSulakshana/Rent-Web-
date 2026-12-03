
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { getPublishedServiceBySlug } from "@/lib/prisma/services";

export const instant = false;

type ServiceDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  await connection();

  // Existing route parameter handling
  const { slug } = await params;

  // Existing database function
  const service = await getPublishedServiceBySlug(slug);

  // Existing not found handling
  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ==========================================
          BREADCRUMB
      ========================================== */}
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-sm">
          <Link
            href="/"
            className="text-slate-500 transition hover:text-blue-600"
          >
            Home
          </Link>

          <ChevronRight size={15} className="text-slate-400" />

          <Link
            href="/services"
            className="text-slate-500 transition hover:text-blue-600"
          >
            Services
          </Link>

          <ChevronRight size={15} className="text-slate-400" />

          <span className="font-semibold text-blue-700">
            {service.name}
          </span>
        </div>
      </div>

      {/* ==========================================
          SERVICE DETAILS
      ========================================== */}
      <section className="px-6 py-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Back Button */}
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={18} />
            Back to Services
          </Link>

          <div className="grid items-start gap-8 lg:grid-cols-3">
            {/* ==========================================
                MAIN SERVICE CONTENT
            ========================================== */}
            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
              {/* Service Image */}
              <div className="relative overflow-hidden bg-slate-100">
                {service.imageUrl ? (
                  <Image
                    src={service.imageUrl}
                    alt={service.name}
                    width={1400}
                    height={900}
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="h-72 w-full object-cover sm:h-96"
                  />
                ) : (
                  <div className="flex h-72 items-center justify-center bg-gradient-to-br from-blue-50 via-slate-100 to-blue-100 sm:h-96">
                    <div className="text-center">
                      <div className="text-7xl">🚗</div>
                      <p className="mt-4 font-semibold text-slate-500">
                        {service.name}
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute left-5 top-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
                    <Tag size={15} />
                    {service.category.name}
                  </span>
                </div>
              </div>

              {/* Service Information */}
              <div className="p-6 sm:p-9 lg:p-10">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Rent.lk Services
                </p>

                <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  {service.name}
                </h1>

                {service.shortDescription && (
                  <p className="mt-6 border-l-4 border-blue-500 pl-5 text-lg leading-8 text-slate-600">
                    {service.shortDescription}
                  </p>
                )}

                {/* Full Description */}
                {service.description && (
                  <div className="mt-9">
                    <h2 className="text-xl font-extrabold text-slate-900">
                      About This Service
                    </h2>

                    <div className="mt-4 whitespace-pre-line text-base leading-8 text-slate-600">
                      {service.description}
                    </div>
                  </div>
                )}

                {/* Service Category */}
                <div className="mt-10 border-t border-slate-100 pt-7">
                  <p className="text-sm font-semibold text-slate-500">
                    Service Category
                  </p>

                  <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 font-bold text-blue-700">
                    <Tag size={17} />
                    {service.category.name}
                  </div>
                </div>
              </div>
            </article>

            {/* ==========================================
                BOOKING SIDEBAR
            ========================================== */}
            <aside className="space-y-6 lg:sticky lg:top-8">
              {/* Booking Card */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="bg-gradient-to-br from-blue-50 via-white to-sky-50 p-7 text-slate-900">
                  <p className="text-sm font-extrabold uppercase tracking-wider text-blue-700">
                    RENT.LK
                  </p>

                  <h2 className="mt-3 text-2xl font-extrabold">
                    Interested in This Service?
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-blue-100">
                    Submit a booking request to get started with this
                    rental service.
                  </p>
                </div>

                <div className="p-7">
                  {/* Existing Price Label */}
                  {service.priceLabel ? (
                    <div className="service-price-info mb-7 rounded-2xl bg-blue-50 p-5">
                      <p className="service-price-info-label text-xs font-bold uppercase tracking-wider text-blue-600">
                        Price Information
                      </p>

                      <p className="service-price-info-value mt-2 text-2xl font-extrabold text-slate-900">
                        {service.priceLabel}
                      </p>
                    </div>
                  ) : (
                    <div className="mb-7 rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm font-semibold text-slate-700">
                        Contact us for pricing
                      </p>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Get in touch with our team for more information
                        about this service.
                      </p>
                    </div>
                  )}

                  {/* Existing Booking Link */}
                  <Link
                    href={`/booking?service=${service.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                  >
                    <CalendarCheck size={19} />
                    Book This Service
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    href="/contact"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-4 font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <MessageCircle size={18} />
                    Contact Us
                  </Link>

                  <div className="mt-7 border-t border-slate-100 pt-6">
                    <div className="flex items-start gap-3">
                      <ShieldCheck
                        size={21}
                        className="mt-0.5 shrink-0 text-blue-600"
                      />

                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          Booking Request
                        </p>

                        <p className="mt-1 text-xs leading-6 text-slate-500">
                          Your booking request will be submitted through
                          our existing booking system.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  Why Choose Rent.lk?
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Explore available services
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Easy booking request process
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm text-slate-600">
                      Direct contact with our team
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* ==========================================
              BOTTOM NAVIGATION
          ========================================== */}
          <div className="mt-12 rounded-3xl bg-blue-700 px-7 py-10 text-center text-white shadow-xl shadow-blue-900/10 sm:px-12">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Looking for More Rental Services?
            </h2>

            <p className="mx-auto mt-3 max-w-xl leading-7 text-blue-100">
              Explore our other services and find the right option
              for your requirements.
            </p>

            <Link
              href="/services"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Explore All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
