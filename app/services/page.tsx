
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Layers3,
  Search,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

import { getAllServices } from "@/lib/prisma/services";

export const instant = false;

export default async function ServicesPage() {
  await connection();

  // Existing database logic - unchanged
  const services = await getAllServices();

  const publishedServices = services.filter(
    (service) => service.status === "PUBLISHED"
  );

  // Existing category grouping logic - unchanged
  const categories = Array.from(
    new Map(
      publishedServices.map((service) => [
        service.category.id,
        service.category,
      ])
    ).values()
  );

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B36]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_20%,rgba(37,99,235,0.45),transparent_35%),radial-gradient(circle_at_90%_80%,rgba(14,165,233,0.25),transparent_35%)]" />

        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-blue-300/10" />
        <div className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-blue-300/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:py-32">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              <Sparkles size={15} />
              Discover Rent.lk
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
            </div>

            <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Rental Solutions
              <span className="mt-3 block text-blue-400">
                Made Simple.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Discover our range of rental services. Find the right solution
              for your needs and send your booking request easily with Rent.lk.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#all-services"
                className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Services
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Us
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7 text-sm font-semibold text-blue-100/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-cyan-400" />
                Explore Rental Services
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-cyan-400" />
                Easy Booking Requests
              </div>
            </div>
          </div>

          {/* HERO INFORMATION CARD */}
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-blue-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-600 via-blue-800 to-[#071B36] p-7 sm:p-9">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
                <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[35px] border-cyan-300/10" />

                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                      RENT.LK COLLECTION
                    </p>

                    <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                      Find Your Service
                    </h2>

                    <p className="mt-2 text-sm text-blue-100/80">
                      Everything you need in one place.
                    </p>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                    <Search size={27} />
                  </div>
                </div>

                <div className="relative mt-9 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-cyan-300">
                      <Layers3 size={22} />
                    </div>

                    <p className="mt-5 text-4xl font-black text-white">
                      {publishedServices.length}
                    </p>

                    <p className="mt-1 text-sm font-medium text-blue-100/80">
                      Available Services
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-cyan-300">
                      <CalendarCheck size={22} />
                    </div>

                    <p className="mt-5 text-4xl font-black text-white">
                      {categories.length}
                    </p>

                    <p className="mt-1 text-sm font-medium text-blue-100/80">
                      Categories
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300 text-blue-950">
                      <CheckCircle2 size={22} />
                    </div>

                    <div>
                      <p className="font-bold text-white">
                        Simple & Convenient
                      </p>
                      <p className="mt-1 text-xs text-blue-100/80">
                        Explore, select and request
                      </p>
                    </div>
                  </div>

                  <Link
                    href="#all-services"
                    className="mt-5 flex items-center justify-between rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
                  >
                    Browse All Services
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="border-b border-slate-200 bg-slate-50 px-6 py-14 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700">
                Explore by Category
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                Browse Categories
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Find the rental service you are looking for.
              </p>
            </div>

            <div className="rounded-full border border-blue-100 bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-sm">
              {categories.length} Categories
            </div>
          </div>

          {publishedServices.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#all-services"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                <Layers3 size={17} />
                All Services
              </Link>

              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`#category-${category.slug}`}
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  {category.name}
                  <ChevronRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ALL SERVICES */}
      <section
        id="all-services"
        className="scroll-mt-24 px-6 py-20 sm:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Sparkles size={14} />
                What We Offer
              </div>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Explore Our{" "}
                <span className="text-blue-600">Services.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-500">
                Discover our available rental services, compare your options
                and choose the right solution for your needs.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Layers3 size={22} />
              </div>

              <div>
                <p className="text-2xl font-black text-slate-950">
                  {publishedServices.length}
                </p>
                <p className="text-xs font-semibold text-slate-500">
                  Published Services
                </p>
              </div>
            </div>
          </div>

          {/* EMPTY STATE */}
          {publishedServices.length === 0 ? (
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 px-6 py-20 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-blue-100 text-5xl">
                🚗
              </div>

              <h2 className="mt-7 text-2xl font-black text-slate-950">
                No Services Available
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                There are currently no published services. Please check again
                later or contact our team.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="space-y-20">
              {categories.map((category, categoryIndex) => {
                const categoryServices = publishedServices.filter(
                  (service) => service.category.id === category.id
                );

                return (
                  <div
                    key={category.id}
                    id={`category-${category.slug}`}
                    className="scroll-mt-28"
                  >
                    {/* CATEGORY HEADING */}
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-700/20">
                          <Layers3 size={25} />
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                            Category{" "}
                            {String(categoryIndex + 1).padStart(2, "0")}
                          </p>

                          <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                            {category.name}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            Explore services in this category
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-700">
                        {categoryServices.length} Services
                      </span>
                    </div>

                    <div className="mb-8 h-px w-full bg-slate-200" />

                    {/* SERVICE CARDS */}
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                      {categoryServices.map((service) => (
                        <article
                          key={service.id}
                          className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10"
                        >
                          {/* SERVICE IMAGE */}
                          <Link
                            href={`/services/${service.slug}`}
                            className="relative block overflow-hidden bg-slate-100"
                          >
                            {service.imageUrl ? (
                              <Image
                                src={service.imageUrl}
                                alt={service.name}
                                width={800}
                                height={600}
                                unoptimized
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-blue-100 to-slate-200 text-7xl transition duration-500 group-hover:scale-105">
                                🚗
                              </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                            <div className="absolute left-4 top-4">
                              <span className="rounded-full border border-white/70 bg-white/95 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                                {category.name}
                              </span>
                            </div>

                            <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition duration-300 group-hover:rotate-45 group-hover:bg-blue-600 group-hover:text-white">
                              <MoveUpRight size={20} />
                            </div>
                          </Link>

                          {/* SERVICE DETAILS */}
                          <div className="flex flex-1 flex-col p-6 sm:p-7">
                            <Link
                              href={`/services/${service.slug}`}
                              className="text-xl font-black leading-snug text-slate-950 transition hover:text-blue-600"
                            >
                              {service.name}
                            </Link>

                            {service.shortDescription && (
                              <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">
                                {service.shortDescription}
                              </p>
                            )}

                            {service.description && (
                              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                                {service.description}
                              </p>
                            )}

                            <div className="mt-auto">
                              {service.priceLabel && (
                                <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                                  <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600">
                                    Price Information
                                  </p>

                                  <p className="mt-1 text-xl font-black text-slate-950">
                                    {service.priceLabel}
                                  </p>
                                </div>
                              )}

                              {/* ACTION BUTTONS */}
                              <div className="mt-6 grid grid-cols-2 gap-3">
                                <Link
                                  href={`/services/${service.slug}`}
                                  className="group/details inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 px-3 py-3.5 text-sm font-bold text-blue-700 transition hover:border-blue-600 hover:bg-blue-50"
                                >
                                  Details
                                  <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover/details:translate-x-1"
                                  />
                                </Link>

                                <Link
                                  href={`/booking?service=${service.id}`}
                                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-3 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-700/15 transition hover:-translate-y-0.5 hover:bg-blue-800"
                                >
                                  Book Now
                                  <ChevronRight size={17} />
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

          {/* BACK TO HOME */}
          <div className="mt-20 border-t border-slate-200 pt-10 text-center">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-700 hover:shadow-md"
            >
              <ArrowRight
                size={17}
                className="rotate-180 transition-transform group-hover:-translate-x-1"
              />
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 pb-20 sm:px-10 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-700 px-7 py-16 shadow-xl shadow-blue-900/10 sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-blue-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-lg">
              <Sparkles size={25} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
              We Are Here To Help
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Need Help Finding
              <span className="mt-2 block text-blue-200">
                the Right Service?
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100 sm:text-base">
              Have questions about our rental services? Contact our team and
              we will help you find the right option for your requirements.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-bold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
            >
              Get in Touch
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
