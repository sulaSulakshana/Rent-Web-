
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Search,
  Sparkles,
} from "lucide-react";
import { getAllServices } from "@/lib/prisma/services";

export const instant = false;

export default async function ServicesPage() {
  await connection();

  // Existing database connection and service retrieval
  const services = await getAllServices();

  // Only published services are displayed
  const publishedServices = services.filter(
    (service) => service.status === "PUBLISHED"
  );

  // Existing category grouping logic
  const categories = Array.from(
    new Map(
      publishedServices.map((service) => [
        service.category.id,
        service.category,
      ])
    ).values()
  );

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ==========================================
          HERO SECTION
      ========================================== */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              <Sparkles size={16} />
              Explore Rent.lk Services
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find the Right
              <span className="block text-blue-400">
                Rental Service
              </span>
              for Your Needs
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore our range of rental services and discover reliable
              solutions for your personal and business needs.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#all-services"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-400" />
                Explore Services
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-400" />
                Easy Booking Requests
              </div>
            </div>
          </div>

          {/* Hero Information Panel */}
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-300">
                    RENT.LK COLLECTION
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Our Services
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Search size={23} />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-3xl font-extrabold text-white">
                    {publishedServices.length}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Published Services
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-3xl font-extrabold text-white">
                    {categories.length}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Service Categories
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <p className="text-sm font-semibold text-white">
                  Find what you need
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Browse our published rental services, explore their
                  details and submit a booking request.
                </p>

                <Link
                  href="#all-services"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300"
                >
                  View all services
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 -z-0 h-24 w-24 rounded-full bg-blue-500/20 blur-2xl" />
          </div>
        </div>
      </section>

      {/* ==========================================
          CATEGORY NAVIGATION
      ========================================== */}
      <section className="border-b border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Explore by category
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Browse Our Categories
              </h2>
            </div>

            <span className="text-sm text-slate-500">
              {categories.length} categories
            </span>
          </div>

          {publishedServices.length > 0 && (
            <div className="flex flex-wrap gap-3">
              <Link
                href="#all-services"
                className="rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                All Services
              </Link>

              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`#category-${category.slug}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  {category.name}
                  <ChevronRight
                    size={14}
                    className="ml-1 inline-block"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          SERVICES LIST
      ========================================== */}
      <section
        id="all-services"
        className="scroll-mt-24 px-6 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Discover what we offer
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Explore Our Services
              </h2>

              <p className="mt-3 max-w-2xl leading-7 text-slate-500">
                Browse our available rental services and find the
                right option for your requirements.
              </p>
            </div>

            {publishedServices.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 shadow-sm">
                {publishedServices.length} Services Available
              </div>
            )}
          </div>

          {/* No Services */}
          {publishedServices.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-4xl">
                🚗
              </div>

              <h2 className="mt-6 text-2xl font-extrabold text-slate-900">
                No Services Available
              </h2>

              <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
                There are currently no published services.
                Please check again later.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Contact Us
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="space-y-16">
              {categories.map((category) => {
                const categoryServices = publishedServices.filter(
                  (service) => service.category.id === category.id
                );

                return (
                  <div
                    key={category.id}
                    id={`category-${category.slug}`}
                    className="scroll-mt-28"
                  >
                    {/* Category Heading */}
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-1.5 rounded-full bg-blue-600" />

                          <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                            {category.name}
                          </h3>
                        </div>

                        <p className="mt-3 pl-4 text-sm text-slate-500">
                          Explore services in this category
                        </p>
                      </div>

                      <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                        {categoryServices.length} Services
                      </span>
                    </div>

                    {/* Service Cards */}
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                      {categoryServices.map((service) => (
                        <article
                          key={service.id}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl"
                        >
                          {/* Service Image */}
                          <Link
                            href={`/services/${service.slug}`}
                            className="relative block overflow-hidden bg-slate-100"
                          >
                            {service.imageUrl ? (
                              <img
                                src={service.imageUrl}
                                alt={service.name}
                                loading="lazy"
                                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-56 items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 text-6xl">
                                🚗
                              </div>
                            )}

                            <div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
                              {category.name}
                            </div>

                            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/40 to-transparent" />
                          </Link>

                          {/* Service Information */}
                          <div className="flex flex-1 flex-col p-6">
                            <Link
                              href={`/services/${service.slug}`}
                              className="text-xl font-extrabold leading-snug text-slate-900 transition hover:text-blue-600"
                            >
                              {service.name}
                            </Link>

                            {service.shortDescription && (
                              <p className="mt-3 text-sm leading-7 text-slate-600">
                                {service.shortDescription}
                              </p>
                            )}

                            {service.description && (
                              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                                {service.description}
                              </p>
                            )}

                            <div className="mt-auto">
                              {/* Existing Price Label */}
                              {service.priceLabel && (
                                <div className="mt-5 border-t border-slate-100 pt-4">
                                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Price Information
                                  </p>

                                  <p className="mt-1 text-lg font-extrabold text-slate-900">
                                    {service.priceLabel}
                                  </p>
                                </div>
                              )}

                              {/* Existing Service Actions */}
                              <div className="mt-6 grid grid-cols-2 gap-3">
                                <Link
                                  href={`/services/${service.slug}`}
                                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-600 px-3 py-3 text-center text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                                >
                                  Details
                                  <ArrowRight size={15} />
                                </Link>

                                <Link
                                  href={`/booking?service=${service.id}`}
                                  className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-3 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
                                >
                                  Book Now
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Back to Home */}
          <div className="mt-16 border-t border-slate-200 pt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3 hover:text-blue-800"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          CONTACT CTA
      ========================================== */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-blue-950 px-7 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Need Help Finding a Service?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Contact our team for more information about our rental
            services and available options.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Get in Touch
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
