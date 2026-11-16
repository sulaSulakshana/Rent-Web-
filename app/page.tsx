
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  Star,
  Phone,
  ShieldCheck,
  MoveUpRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import { getPageBySlug } from "@/lib/prisma/pages";
import { getPublishedServices } from "@/lib/prisma/services";
import { getPublishedTestimonials } from "@/lib/prisma/testimonials";
import { getPublishedGalleryItems } from "@/lib/prisma/gallery";

export const instant = false;

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string | null;
  centered?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700">
        <Sparkles size={14} />
        {eyebrow}
      </div>

      <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[46px]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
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

      {/* =====================================
          HERO SECTION
      ===================================== */}

      {hero && (
        <section id="home" className="relative isolate flex min-h-[720px] w-full items-center overflow-hidden bg-slate-950 sm:min-h-[790px] lg:min-h-[850px]">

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

          <div className="absolute inset-0 bg-slate-950/30" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/15" />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/15" />

          <div className="absolute inset-0 bg-blue-950/10" />

          <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-20 pt-36 sm:px-8 sm:pb-28 lg:px-16">

            <div className="max-w-4xl">

              <div className="rent-reveal inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xl sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_#60a5fa]" />
                Welcome to Rent.lk
                <span className="text-white/40">|</span>
                Your Rental Partner
              </div>

              <h1 className="rent-reveal-delay mt-8 max-w-4xl text-balance text-4xl font-black leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-[82px]">
                {hero.title}
              </h1>

              {hero.subtitle && (
                <p className="rent-reveal-delay-2 mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
                  {hero.subtitle}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-xs font-semibold text-white/90 sm:text-sm">

                <span className="flex items-center gap-2">
                  <ShieldCheck size={19} className="text-blue-300" />
                  Trusted Rental Partner
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={19} className="text-blue-300" />
                  Multiple Categories
                </span>

                <span className="flex items-center gap-2">
                  <Phone size={19} className="text-blue-300" />
                  Direct Contact
                </span>

              </div>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href={hero.buttonUrl || "/services"}
                  className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-extrabold text-white shadow-xl shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  {hero.buttonText || "Explore Rentals"}
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-slate-950"
                >
                  Contact Us
                  <MoveUpRight size={18} />
                </Link>

              </div>

            </div>

            <div className="mt-16 hidden max-w-2xl items-center gap-10 border-t border-white/25 pt-7 text-xs font-semibold text-white/80 sm:flex">

              <div>
                <strong className="block text-2xl font-black text-white">01</strong>
                Easy Rental Search
              </div>

              <div className="h-10 border-l border-white/25" />

              <div>
                <strong className="block text-2xl font-black text-white">02</strong>
                Multiple Categories
              </div>

              <div className="h-10 border-l border-white/25" />

              <div>
                <strong className="block text-2xl font-black text-white">03</strong>
                Direct Contact
              </div>

            </div>

          </div>

          <div className="rent-float absolute bottom-12 right-10 z-10 hidden lg:flex">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
              <ArrowRight size={27} className="rotate-45" />
            </div>
          </div>

        </section>
      )}

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section id="about" className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28">

        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <div className="rent-card group relative">

            <div className="relative h-[340px] overflow-hidden rounded-[32px] bg-slate-100 sm:h-[460px]">

              <Image
                src="/images/about%20us.jpg"
                alt="Discover Rent.lk rental services"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="rent-image object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

              <div className="absolute left-6 top-6 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-xl">
                RENT.LK
              </div>

              <div className="absolute bottom-7 left-7 right-7 text-white sm:bottom-10 sm:left-10">

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                  Discover More
                </p>

                <h3 className="mt-3 max-w-md text-2xl font-extrabold sm:text-3xl">
                  Everything You Need, In One Place.
                </h3>

              </div>

            </div>

            <div className="absolute -bottom-6 -right-3 hidden rounded-2xl border border-blue-100 bg-white p-5 shadow-xl sm:block lg:-right-7">

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <ShieldCheck size={25} />
                </div>

              
              </div>

            </div>

          </div>

          <div className="rent-reveal-delay">

            <SectionHeading
              eyebrow="About Rent.lk"
              title="A Simpler Way To Find What You Need To Rent."
              description="Rent.lk brings rental options together in one convenient place. Explore available services, discover different rental solutions and connect directly with our team."
            />

            <div className="mt-9 grid grid-cols-3 gap-3">

              {[
                { icon: "🏠", label: "Properties" },
                { icon: "🚗", label: "Vehicles" },
                { icon: "🚜", label: "Equipment" },
              ].map((item) => (

                <Link
                  key={item.label}
                  href="/services"
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 px-2 py-6 text-center transition hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50"
                >
                  <span className="text-3xl transition-transform group-hover:scale-110">
                    {item.icon}
                  </span>

                  <span className="text-xs font-extrabold text-slate-700 sm:text-sm">
                    {item.label}
                  </span>

                </Link>

              ))}

            </div>

            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Discover Our Story
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

        </div>

      </section>

      {/* =====================================
          POPULAR SERVICES
      ===================================== */}

      {services.length > 0 && (
        <section id="services" className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-28">

          <div className="mx-auto max-w-7xl">

            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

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
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>

            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {services.slice(0, 4).map((service) => (

                <article
                  key={service.id}
                  className="rent-card group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
                >

                  <Link href={`/services/${service.slug}`} className="block">

                    <div className="relative h-52 overflow-hidden bg-slate-100">

                      <Image
                        src={service.imageUrl || "/images/gallery.webp"}
                        alt={service.name}
                        fill
                        unoptimized
                        quality={85}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="rent-image object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-60" />

                      <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition group-hover:bg-blue-600 group-hover:text-white">
                        <MoveUpRight size={19} />
                      </span>

                    </div>

                    <div className="p-6">

                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                        {service.category?.name || "Rental Service"}
                      </p>

                      <h3 className="mt-3 line-clamp-1 text-lg font-extrabold text-slate-900 transition group-hover:text-blue-700">
                        {service.name}
                      </h3>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">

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

      {/* =====================================
          WHY CHOOSE RENT.LK
      ===================================== */}

      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-24">

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="Why Choose Us"
            title="Rental Search Made Simple."
            description="We make it easier to explore rental options, discover services and get in touch with our team."
            centered
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">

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

      {/* =====================================
          ALL RENTAL SERVICES
      ===================================== */}

      {popularRentals && (
        <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-28">

          <div className="mx-auto max-w-7xl">

            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">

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
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>

            </div>

            <div className="mx-auto mb-10 max-w-3xl">

              <Link
                href="/services"
                aria-label="Search all rental services"
                className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white px-5 py-5 shadow-sm transition hover:border-blue-300 hover:shadow-lg"
              >

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Search size={21} />
                </span>

                <span className="flex-1 text-sm font-semibold text-slate-500">
                  Search by service or category...
                </span>

                <ArrowRight size={20} className="text-blue-600" />

              </Link>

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
                    className="rent-card group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
                  >

                    <Link href={`/services/${service.slug}`} className="block">

                      <div className="relative h-60 overflow-hidden bg-slate-100">

                        <Image
                          src={service.imageUrl || "/images/gallery.webp"}
                          alt={service.name}
                          fill
                          quality={85}
                          unoptimized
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

                      <div className="p-7">

                        {service.category?.name && (
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                            {service.category.name}
                          </p>
                        )}

                        <h3 className="mt-3 text-xl font-extrabold text-slate-900 transition group-hover:text-blue-700">
                          {service.name}
                        </h3>

                        {service.shortDescription && (
                          <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-500">
                            {service.shortDescription}
                          </p>
                        )}

                        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">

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

      {/* =====================================
          GALLERY
      ===================================== */}

      <section id="gallery" className="bg-white px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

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
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>

          </div>

          {galleryItems.length > 0 ? (

            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">

              {galleryItems.map((item, index) => (

                <article
                  key={item.id}
                  className={`rent-card group relative overflow-hidden rounded-3xl bg-slate-100 ${
                    index === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                >

                  <div
                    className={`relative overflow-hidden ${
                      index === 0
                        ? "h-64 sm:h-80 lg:h-full lg:min-h-[530px]"
                        : "h-52 sm:h-64 lg:h-[255px]"
                    }`}
                  >

                    <Image
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      fill
                      quality={85}
                      unoptimized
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

      {/* =====================================
          CUSTOMER REVIEWS
      ===================================== */}

      {customerReviews && (

        <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-28">

          <div className="mx-auto max-w-7xl">

            <SectionHeading
              eyebrow="Customer Experiences"
              title={customerReviews.title || "What Our Customers Say"}
              description={customerReviews.subtitle}
              centered
            />

            {customerReviews.imageUrl && (

              <div className="rent-card group relative mt-12 h-64 overflow-hidden rounded-3xl bg-slate-100 sm:h-96">

                <Image
                  src={customerReviews.imageUrl}
                  alt={customerReviews.title || "Customer Reviews"}
                  fill
                  quality={85}
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="rent-image object-cover"
                />

              </div>

            )}

            {testimonials.length > 0 ? (

              <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                {testimonials.map((testimonial) => (

                  <article
                    key={testimonial.id}
                    className="rent-card rounded-3xl border border-slate-100 bg-white p-7 shadow-sm"
                  >

                    <div className="mb-6 flex gap-1 text-amber-400">

                      {Array.from(
                        {
                          length: Math.min(
                            5,
                            Math.max(0, testimonial.rating ?? 5),
                          ),
                        },
                        (_, index) => (
                          <Star key={index} size={17} fill="currentColor" />
                        ),
                      )}

                    </div>

                    <p className="text-sm leading-8 text-slate-600">
                      “{testimonial.message}”
                    </p>

                    <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-6">

                      {testimonial.photoUrl ? (

                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-100">

                          <Image
                            src={testimonial.photoUrl}
                            alt={testimonial.customerName}
                            fill
                            sizes="48px"
                            quality={75}
                            unoptimized
                            className="object-cover"
                          />

                        </div>

                      ) : (

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 font-extrabold text-white">
                          {testimonial.customerName.charAt(0).toUpperCase()}
                        </div>

                      )}

                      <div>

                        <h3 className="text-sm font-extrabold text-slate-900">
                          {testimonial.customerName}
                        </h3>

                        {(testimonial.customerRole ||
                          testimonial.companyName) && (

                          <p className="mt-1 text-xs text-slate-500">
                            {[testimonial.customerRole, testimonial.companyName]
                              .filter(Boolean)
                              .join(" • ")}
                          </p>

                        )}

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            ) : (

              <div className="mt-12 rounded-3xl border border-blue-100 bg-white p-10 text-center text-slate-500">
                Customer reviews will be displayed here soon.
              </div>

            )}

            {customerReviews.body && (

              <p className="mx-auto mt-9 max-w-3xl whitespace-pre-wrap text-center text-sm leading-8 text-slate-600">
                {customerReviews.body}
              </p>

            )}

            <div className="mt-12 text-center">

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Share Your Experience
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </section>

      )}

      {/* =====================================
          CONTACT CALL TO ACTION
      ===================================== */}

      <section id="contact" className="bg-white px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-9">

        <div className="relative mx-auto flex min-h-[520px] max-w-[1600px] items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-5 py-16 text-center shadow-2xl shadow-blue-900/15 sm:min-h-[560px] sm:rounded-[36px] sm:px-12 sm:py-20 lg:min-h-[690px] lg:rounded-[44px]">

          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />

          <div className="absolute -bottom-44 -left-24 h-[450px] w-[450px] rounded-full border border-white/10" />

          <div className="absolute right-20 top-20 h-32 w-32 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
              <Sparkles size={15} />
              Let&apos;s Get Started
            </div>

            <h2 className="mt-7 text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Ready To Find What You{" "}
              <span className="lg:block">Need?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-blue-100 sm:text-lg">
              We are here to help you find the right rental and make your experience simple. Get in touch with our team today.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-extrabold text-blue-800 transition hover:-translate-y-1 hover:bg-blue-50 sm:px-10 sm:py-5"
              >
                Contact Our Team
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-8 py-4 text-sm font-extrabold text-white backdrop-blur-md transition hover:bg-white/20 sm:px-10 sm:py-5"
              >
                Book A Rental
                <MoveUpRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          OTHER CMS SECTIONS
      ===================================== */}

      {otherSections.map((section) => (

        <section
          key={section.id}
          className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24"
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
                  quality={85}
                  unoptimized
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
