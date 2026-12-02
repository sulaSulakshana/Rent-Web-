
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  Phone,
  ShieldCheck,
  MoveUpRight,
  Sparkles,
  ChevronRight,
  Play,
} from "lucide-react";

import AboutIntroduction from "@/components/website/about-introduction";
import { getPageBySlug } from "@/lib/prisma/pages";
import { getPublishedServices } from "@/lib/prisma/services";
import { getPublishedTestimonials } from "@/lib/prisma/testimonials";
import { getPublishedGalleryItems } from "@/lib/prisma/gallery";
import TestimonialCarousel from "@/components/website/testimonial-carousel";

export const instant = false;

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string | null;
  centered?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] ${
          dark
            ? "border-white/10 bg-white/5 text-blue-200"
            : "border-blue-100 bg-blue-50 text-blue-700"
        }`}
      >
        <Sparkles size={14} />
        {eyebrow}
      </div>

      <h2
        className={`mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px] ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-sm leading-8 sm:text-base ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default async function Home() {
  await connection();

  const [page, services, testimonials, galleryItems] = await Promise.all([
    getPageBySlug("home"),
    getPublishedServices(),
    getPublishedTestimonials(),
    getPublishedGalleryItems(),
  ]);

  if (!page || page.status !== "PUBLISHED") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="text-center">
          <h1 className="text-5xl font-black text-slate-950">Rent.lk</h1>
          <p className="mt-3 text-slate-500">Welcome to Rent.lk</p>
        </div>
      </main>
    );
  }

  const sections = page.sections.filter((section) => section.isVisible);

  const hero = sections.find((section) => section.sectionKey === "hero");

  const heroVideoUrl = hero?.imageUrl
    ?.split(/[?#]/, 1)[0]
    .toLowerCase()
    .endsWith(".mp4")
    ? hero.imageUrl
    : "/videos/hero.mp4";

  const popularRentals = sections.find(
    (section) => section.sectionKey === "popular_rentals",
  );

  const customerReviews = sections.find(
    (section) => section.sectionKey === "customer_reviews",
  );

  const otherSections = sections.filter(
    (section) =>
      section.sectionKey !== "hero" &&
      section.sectionKey !== "popular_rentals" &&
      section.sectionKey !== "customer_reviews",
  );

  const categories = Array.from(
    new Set(
      services
        .map((service) => service.category?.name)
        .filter((name): name is string => Boolean(name)),
    ),
  );

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <style>{`
        @keyframes rentFadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rentFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .rent-reveal {
          animation: rentFadeUp .85s ease-out both;
        }

        .rent-reveal-delay {
          animation: rentFadeUp .85s ease-out .18s both;
        }

        .rent-reveal-delay-2 {
          animation: rentFadeUp .85s ease-out .35s both;
        }

        .rent-float {
          animation: rentFloat 5s ease-in-out infinite;
        }

        .rent-image {
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .rent-card:hover .rent-image {
          transform: scale(1.06);
        }

        .rent-card {
          transition: transform .35s ease, box-shadow .35s ease;
        }

        .rent-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 22px 50px rgba(15, 45, 100, .10);
        }

        @media (prefers-reduced-motion: reduce) {
          .rent-reveal,
          .rent-reveal-delay,
          .rent-reveal-delay-2,
          .rent-float {
            animation: none !important;
          }

          .rent-image,
          .rent-card {
            transition: none !important;
          }
        }
      `}</style>





    
      {/* HERO SECTION */}
      {hero && (
        <section
          id="home"
          className="relative isolate flex min-h-[620px] w-full items-center overflow-hidden bg-slate-950 sm:min-h-[680px] lg:min-h-[740px]"
        >
          {/* Existing Background Video */}
          <video
            key={heroVideoUrl}
            src={heroVideoUrl}
            poster="/images/gallery.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Video Overlay */}
          <div className="absolute inset-0 bg-slate-950/30" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/10" />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/15" />

          {/* Background Glow */}
          <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />

          <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-[110px]" />

          {/* Hero Container */}
          <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-20 pt-36 sm:px-8 sm:pb-24 lg:px-16">

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">

              {/* LEFT CONTENT */}
              <div className="max-w-3xl">

                {/* Small Label */}
                <div className="rent-reveal inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-xl">
                  <ShieldCheck
                    size={15}
                    className="text-blue-300"
                  />
                  Find Your Perfect Rental
                </div>

                {/* Dynamic Heading */}
                <h1 className="rent-reveal-delay mt-7 max-w-3xl text-balance text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[76px]">
                  {hero.title}
                </h1>

                {/* Dynamic Description */}
                {hero.subtitle && (
                  <p className="rent-reveal-delay-2 mt-6 max-w-xl text-base font-medium leading-8 text-white/80 sm:text-lg sm:leading-9">
                    {hero.subtitle}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="mt-9 flex flex-wrap items-center gap-4">

                  {/* Primary Button */}
                  <Link
                    href={hero.buttonUrl || "/services"}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-4 text-sm font-extrabold text-white shadow-xl shadow-blue-950/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-600/30"
                  >
                    {hero.buttonText || "Explore Rentals"}

                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  {/* Secondary Button */}
                  <Link
                    href="/services"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-blue-700"
                  >
                    Browse Services

                    <MoveUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                </div>

                {/* Trust Information */}
                <div className="mt-12 flex flex-wrap items-center gap-x-9 gap-y-6">

                  {/* Trust Item 01 */}
                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-300/25 bg-blue-500/15 text-blue-300 backdrop-blur-xl">
                      <ShieldCheck size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-extrabold text-white">
                        Trusted Partner
                      </p>

                      <p className="mt-1 text-xs font-medium text-white/65">
                        Reliable Rental Services
                      </p>
                    </div>

                  </div>

                  {/* Trust Item 02 */}
                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-green-300/25 bg-green-500/15 text-green-300 backdrop-blur-xl">
                      <CheckCircle2 size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-extrabold text-white">
                        Multiple Categories
                      </p>

                      <p className="mt-1 text-xs font-medium text-white/65">
                        Find What You Need
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* RIGHT SIDE - KEEP VIDEO VISIBLE */}
              <div className="hidden min-h-[300px] lg:block" />

            </div>

            {/* Scroll Indicator */}
            <a
              href="#services"
              aria-label="Scroll to rental services"
              className="absolute bottom-7 right-10 hidden flex-col items-center gap-3 text-white/75 transition hover:text-white lg:flex"
            >
              <span className="flex h-11 w-6 items-start justify-center rounded-full border-2 border-white/50 p-1.5">
                <span className="h-2 w-1 rounded-full bg-white" />
              </span>

              <span className="text-xs font-semibold tracking-wide">
                Scroll Down
              </span>
            </a>

          </div>
        </section>
      )}

      {/* ABOUT RENT.LK */}

      <AboutIntroduction />

      {/* POPULAR SERVICES */}

      {services.length > 0 && (
        <section
          id="services"
          className="bg-slate-50 px-5 py-14 sm:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Our Services"
                title="Explore Popular Rentals"
                description="Discover our popular rental solutions and find the right service for your needs."
              />

              <Link
                href="/services"
                className="group hidden items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white sm:inline-flex"
              >
                View All Services
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.slice(0, 4).map((service) => (
                <article
                  key={service.id}
                  className="rent-card group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
                >
                  <Link href={`/services/${service.slug}`} className="flex h-full flex-col">
                    <div className="relative h-52 shrink-0 overflow-hidden bg-slate-100">
                      <Image
                        src={service.imageUrl || "/images/gallery.webp"}
                        alt={service.name}
                        fill
                        quality={75}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="rent-image object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-60" />

                      <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition group-hover:bg-blue-600 group-hover:text-white">
                        <MoveUpRight size={19} />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                        {service.category?.name || "Rental Service"}
                      </p>

                      <h3 className="mt-3 line-clamp-1 text-lg font-extrabold text-slate-900 transition group-hover:text-blue-700">
                        {service.name}
                      </h3>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                        <span className="text-sm font-bold text-slate-600">
                          {service.priceLabel || "Contact for Price"}
                        </span>

                        <ArrowRight size={18} className="text-blue-600" />
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHY CHOOSE RENT.LK */}

      <section className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Rental Search Made Simple."
            description="We make it easier to explore rental options, discover services and get in touch with our team."
            centered
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: CheckCircle2,
                number: "01",
                title: "Multiple Rentals",
                description:
                  "Discover different rental categories and services in one convenient place.",
              },
              {
                icon: Search,
                number: "02",
                title: "Easy to Explore",
                description:
                  "Browse available services, images and important information quickly.",
              },
              {
                icon: Phone,
                number: "03",
                title: "Direct Contact",
                description:
                  "Connect with our team through phone, WhatsApp or our contact form.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rent-card rounded-3xl border border-blue-100 bg-white p-8 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={25} />
                    </div>

                    <span className="text-3xl font-black text-blue-100">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL RENTAL SERVICES */}

      {popularRentals && (
        <section className="bg-slate-50 px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Browse All Rentals"
                title="Our Rental Collection"
                description={
                  popularRentals.subtitle ||
                  "Explore our rental services and discover the right solution for your needs."
                }
              />

              <Link
                href="/services"
                className="group hidden items-center gap-2 text-sm font-extrabold text-blue-700 transition hover:text-blue-900 sm:inline-flex"
              >
                Explore All
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mx-auto mb-10 max-w-3xl">
              <form
                action="/services#all-services"
                method="get"
                role="search"
                className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white px-5 py-4 shadow-sm transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Search size={21} aria-hidden="true" />
                </span>

                <label htmlFor="home-service-search" className="sr-only">
                  Search by service or category
                </label>

                <input
                  id="home-service-search"
                  name="q"
                  type="search"
                  placeholder="Search by service or category..."
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-700 outline-none placeholder:text-slate-500"
                />

                <button
                  type="submit"
                  aria-label="Search services"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-blue-600 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </form>

              {categories.length > 0 && (
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <Link
                    href="/services"
                    className="rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm"
                  >
                    All Services
                  </Link>

                  {categories.map((category) => (
                    <Link
                      key={category}
                      href="/services"
                      className="rounded-full border border-blue-100 bg-white px-5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-blue-400 hover:text-blue-700"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              )}

              <p className="mt-5 text-center text-xs font-semibold text-slate-400">
                {services.length} Rental Services Available
              </p>
            </div>

            {services.length > 0 ? (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <article
                    key={service.id}
                    className="rent-card group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
                  >
                    <Link href={`/services/${service.slug}`} className="flex flex-1 flex-col">
                      <div className="relative h-60 shrink-0 overflow-hidden bg-slate-100">
                        <Image
                          src={service.imageUrl || "/images/gallery.webp"}
                          alt={service.name}
                          fill
                          quality={75}
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="rent-image object-cover"
                        />

                        {service.isFeatured && (
                          <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-2 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-lg">
                            Featured
                          </span>
                        )}

                        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition group-hover:bg-blue-600 group-hover:text-white">
                          <MoveUpRight size={19} />
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-7">
                        {service.category?.name && (
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                            {service.category.name}
                          </p>
                        )}

                        <h3 className="mt-3 text-xl font-extrabold text-slate-900 transition group-hover:text-blue-700">
                          {service.name}
                        </h3>

                        {service.shortDescription && (
                          <p className="mt-3 min-h-14 line-clamp-2 text-sm leading-7 text-slate-500">
                            {service.shortDescription}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                          {service.priceLabel ? (
                            <span className="font-extrabold text-slate-800">
                              {service.priceLabel}
                            </span>
                          ) : (
                            <span className="text-sm text-slate-500">
                              Contact for details
                            </span>
                          )}

                          <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                            View Details
                            <ChevronRight size={16} />
                          </span>
                        </div>
                      </div>
                    </Link>

                    <div className="px-7 pb-7">
                      <Link
                        href={`/booking?service=${service.id}`}
                        className="block rounded-full bg-blue-600 px-5 py-4 text-center text-sm font-extrabold text-white shadow-md shadow-blue-600/15 transition hover:bg-blue-700"
                      >
                        Book This Service
                        <ArrowRight size={17} className="ml-2 inline" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-blue-100 bg-white p-12 text-center">
                <p className="font-bold text-slate-800">
                  No rental services available yet.
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Please check back soon for our latest services.
                </p>
              </div>
            )}

            {popularRentals.body && (
              <p className="mx-auto mt-10 max-w-3xl whitespace-pre-wrap text-center text-sm leading-8 text-slate-600">
                {popularRentals.body}
              </p>
            )}
          </div>
        </section>
      )}

      {/* GALLERY */}

      <section
        id="gallery"
        className="bg-white px-5 py-14 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Gallery"
              title="A Closer Look At Our Collection."
              description="Explore our rental services, available collections and recent highlights."
            />

            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-6 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
            >
              Explore Gallery
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {galleryItems.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
              {galleryItems.map((item) => (
                <article
                  key={item.id}
                  className="rent-card group relative overflow-hidden rounded-3xl bg-slate-100"
                >
                  <div className="relative h-52 overflow-hidden sm:h-60 lg:h-64">
                    <Image
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      fill
                      quality={70}
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 50vw"
                      className="rent-image object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

                    <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6">
                      {item.category && (
                        <span className="mb-2 inline-block text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-200">
                          {item.category}
                        </span>
                      )}

                      <h3 className="text-base font-extrabold text-white sm:text-xl">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/80 sm:text-sm">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-blue-100 bg-blue-50/50 p-12 text-center">
              <p className="font-bold text-slate-800">
                Gallery images will be displayed here soon.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Please publish gallery images from the Admin Dashboard.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}

      {customerReviews && (
        <section className="bg-slate-950 px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Customer Experiences"
              title={customerReviews.title || "What Our Customers Say"}
              description={customerReviews.subtitle}
              centered
              dark
            />

            {customerReviews.imageUrl && (
              <div className="rent-card group relative mx-auto mt-10 h-48 max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 sm:h-64">
                <Image
                  src={customerReviews.imageUrl}
                  alt={customerReviews.title || "Customer Reviews"}
                  fill
                  quality={75}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="rent-image object-cover"
                />
              </div>
            )}

            {testimonials.length > 0 ? (
              <TestimonialCarousel testimonials={testimonials} />
            ) : (
              <div className="mt-12 rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
                Customer reviews will be displayed here soon.
              </div>
            )}

            {customerReviews.body && (
              <p className="mx-auto mt-9 max-w-3xl whitespace-pre-wrap text-center text-sm leading-8 text-slate-300">
                {customerReviews.body}
              </p>
            )}
          </div>
        </section>
      )}

      {/* OTHER CMS SECTIONS */}

      {otherSections.map((section) => (
        <section
          key={section.id}
          className="bg-slate-50 px-5 py-14 sm:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-7xl text-center">
            {section.title && (
              <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                {section.title}
              </h2>
            )}

            {section.subtitle && (
              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
                {section.subtitle}
              </p>
            )}

            {section.imageUrl && (
              <div className="rent-card group relative mt-10 h-72 overflow-hidden rounded-3xl bg-slate-100 sm:h-[420px]">
                <Image
                  src={section.imageUrl}
                  alt={section.title || "Rent.lk"}
                  fill
                  quality={75}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="rent-image object-cover"
                />
              </div>
            )}

            {section.body && (
              <p className="mx-auto mt-8 max-w-3xl whitespace-pre-wrap leading-8 text-slate-600">
                {section.body}
              </p>
            )}

            {section.buttonText && section.buttonUrl && (
              <div className="mt-9">
                <Link
                  href={section.buttonUrl}
                  className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-extrabold text-white transition hover:bg-blue-700"
                >
                  {section.buttonText}
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}
          </div>
        </section>
      ))}
    </main>
  );
}
