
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
  Building2,
  Car,
  Tractor,
  Clock3,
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
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string | null;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-700">
        <Sparkles size={13} />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[48px] ${
          light ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-xl text-sm leading-8 sm:text-base ${
            light ? "text-slate-300" : "text-slate-500"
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
          <h1 className="text-5xl font-black text-[#102b50]">
            Rent<span className="text-blue-600">.lk</span>
          </h1>
          <p className="mt-3 text-slate-500">
            Welcome to Rent.lk
          </p>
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
    (section) => section.sectionKey === "popular_rentals"
  );

  const customerReviews = sections.find(
    (section) => section.sectionKey === "customer_reviews"
  );

  const otherSections = sections.filter(
    (section) =>
      section.sectionKey !== "hero" &&
      section.sectionKey !== "popular_rentals" &&
      section.sectionKey !== "customer_reviews"
  );

  const categories = Array.from(
    new Set(
      services
        .map((service) => service.category?.name)
        .filter((name): name is string => Boolean(name))
    )
  );

  const rentalTypes = [
    { icon: Building2, label: "Properties", color: "bg-blue-50 text-blue-700" },
    { icon: Car, label: "Vehicles", color: "bg-orange-50 text-orange-600" },
    { icon: Tractor, label: "Equipment", color: "bg-emerald-50 text-emerald-700" },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <style>{`
        @keyframes rentReveal {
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
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        .rent-reveal {
          animation: rentReveal .8s ease-out both;
        }

        .rent-reveal-delay {
          animation: rentReveal .8s ease-out .2s both;
        }

        .rent-float {
          animation: rentFloat 5s ease-in-out infinite;
        }

        .rent-card {
          transition: transform .35s ease, box-shadow .35s ease;
        }

        .rent-card:hover {
          transform: translateY(-6px);
        }

        .rent-image {
          transition: transform .7s cubic-bezier(.2,.7,.2,1);
        }

        .rent-card:hover .rent-image {
          transform: scale(1.07);
        }

        .rent-soft-grid {
          background-image: radial-gradient(#bfdbfe 1px, transparent 1px);
          background-size: 22px 22px;
        }

        @media (prefers-reduced-motion: reduce) {
          .rent-reveal,
          .rent-reveal-delay,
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

      <section
        id="home"
        className="relative isolate flex min-h-[760px] w-full items-center overflow-hidden bg-[#102b50] sm:min-h-[840px] lg:min-h-[900px]"
      >
        {hero && (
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
            className="absolute inset-0 z-0 h-full w-full object-cover object-center"
          />
        )}

        <div className="absolute inset-0 z-[1] bg-slate-950/35" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#071a33]/90 via-[#102b50]/60 to-transparent" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#071a33]/60 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-20 pt-32 sm:px-8 lg:px-14 lg:pb-28">
          <div className="max-w-4xl rent-reveal">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xl sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              Welcome to Rent.lk
              <span className="text-white/50">|</span>
              Your Rental Partner
            </div>

            <h1 className="mt-8 max-w-4xl text-balance text-4xl font-black leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-[76px]">
              {hero?.title || "Find Everything You Need to Rent."}
            </h1>

            {hero?.subtitle && (
              <p className="mt-6 max-w-2xl text-sm leading-8 text-white/80 sm:text-lg sm:leading-9">
                {hero.subtitle}
              </p>
            )}

            {!hero?.subtitle && (
              <p className="mt-6 max-w-2xl text-sm leading-8 text-white/80 sm:text-lg">
                Discover rental solutions, explore available services and
                connect with us to find exactly what you need.
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={hero?.buttonUrl || "/services"}
                className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                {hero?.buttonText || "Explore Rentals"}
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-lg transition hover:bg-white hover:text-[#102b50]"
              >
                Contact Us
                <MoveUpRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-xs font-semibold text-white/90 sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-cyan-300" />
                Easy Rental Search
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-cyan-300" />
                Multiple Categories
              </span>
              <span className="flex items-center gap-2">
                <Phone size={18} className="text-cyan-300" />
                Direct Contact
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-[2] h-20 bg-gradient-to-t from-white to-transparent" />

        <div className="absolute bottom-12 right-10 z-10 hidden h-14 w-14 items-center justify-center rounded-full border border-white/40 text-white backdrop-blur-md lg:flex">
          <ArrowRight size={24} className="rotate-45" />
        </div>
      </section>

      {/* RENTAL CATEGORY STRIP */}

      <section
        id={services.length === 0 ? "services" : undefined}
        className="relative z-10 mx-auto -mt-2 max-w-7xl px-5 sm:px-8"
      >
        <div className="grid gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:grid-cols-3 sm:p-7">
          {rentalTypes.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href="/services"
                className={`group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-slate-50 ${
                  index !== 0 ? "sm:border-l sm:border-slate-100 sm:pl-7" : ""
                }`}
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${item.color} transition group-hover:scale-110`}
                >
                  <Icon size={27} />
                </span>
                <span className="flex-1">
                  <span className="block text-base font-extrabold text-slate-900">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Explore rental options
                  </span>
                </span>
                <ChevronRight
                  size={20}
                  className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section
        id="about"
        className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-blue-50/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="rent-card group relative">
            <div className="relative h-[330px] overflow-hidden rounded-[30px] bg-slate-100 sm:h-[460px]">
              <Image
                src="/images/gallery.webp"
                alt="Rent.lk rental collection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="rent-image object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102b50]/80 via-transparent to-transparent" />

              <div className="absolute left-6 top-6 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-blue-800 shadow-lg">
                Discover Rent.lk
              </div>

              <div className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                  One convenient destination
                </p>
                <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                  Your needs. Our rental solutions.
                </h3>
              </div>
            </div>

            <div className="rent-float absolute -bottom-7 -right-2 rounded-2xl border border-blue-50 bg-white p-5 shadow-xl sm:-right-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <ShieldCheck size={22} />
                </span>
                <div>
                  <p className="text-sm font-black text-slate-900">
                    Rent.lk
                  </p>
                  <p className="text-xs text-slate-500">
                    Your rental partner
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rent-reveal-delay pt-4">
            <SectionHeading
              eyebrow="About Rent.lk"
              title="A smarter way to find what you need."
              description="Rent.lk brings rental options together in one convenient place. Find the right service, explore your options and connect directly with our team."
            />

            <div className="mt-8 space-y-4">
              {[
                "Explore different rental categories.",
                "Discover available services in one place.",
                "Get in touch with our team easily.",
              ].map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <CheckCircle2 size={16} />
                  </span>
                  <span className="text-sm font-semibold text-slate-700">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#102b50] px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Discover More
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES */}

      {services.length > 0 && (
        <section
          id="services"
          className="bg-[#f4f8ff] px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Explore Our Collection"
                title="Popular Rental Services"
                description="Discover our available rental solutions and find the right option for your requirements."
              />

              <Link
                href="/services"
                className="hidden items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white sm:inline-flex"
              >
                View All Services <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.slice(0, 4).map((service, index) => (
                <article
                  key={service.id}
                  className="rent-card group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-2xl hover:shadow-blue-900/10"
                >
                  <Link href={`/services/${service.slug}`} className="block">
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <Image
                        src={service.imageUrl || "/images/gallery.webp"}
                        alt={service.name}
                        fill
                        unoptimized
                        quality={85}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="rent-image object-cover"
                      />

                      <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-sm font-black text-blue-700 shadow">
                        0{index + 1}
                      </span>

                      <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition group-hover:scale-110">
                        <MoveUpRight size={18} />
                      </span>
                    </div>

                    <div className="p-5">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-blue-600">
                        {service.category?.name || "Rental Service"}
                      </p>

                      <h3 className="mt-3 line-clamp-1 text-lg font-extrabold text-slate-900 transition group-hover:text-blue-700">
                        {service.name}
                      </h3>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-sm font-bold text-slate-600">
                          {service.priceLabel || "Contact for Price"}
                        </span>
                        <ArrowRight
                          size={18}
                          className="text-blue-600 transition group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center sm:hidden">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white"
              >
                View All Services <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* WHY CHOOSE US */}

      <section className="relative overflow-hidden bg-[#102b50] px-5 py-20 sm:px-8 lg:py-24">
        <div className="absolute inset-0 rent-soft-grid opacity-[0.08]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
              <Sparkles size={14} />
              Why Choose Rent.lk
            </div>

            <h2 className="text-3xl font-black text-white sm:text-4xl lg:text-5xl">
              Rental Search Made Simple
            </h2>

            <p className="mt-5 text-sm leading-8 text-blue-100/70 sm:text-base">
              Explore rental options and get connected with the information
              and support you need.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: CheckCircle2,
                title: "Multiple Rentals",
                description:
                  "Explore different rental categories and services in one convenient place.",
                color: "bg-blue-500/15 text-cyan-300",
              },
              {
                icon: Search,
                title: "Easy to Explore",
                description:
                  "Browse services, images and important information quickly.",
                color: "bg-orange-500/15 text-orange-300",
              },
              {
                icon: Phone,
                title: "Direct Contact",
                description:
                  "Connect with our team through phone, WhatsApp or our contact form.",
                color: "bg-emerald-500/15 text-emerald-300",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rent-card rounded-3xl border border-white/10 bg-white/[0.07] p-8 backdrop-blur-sm hover:bg-white/[0.12]"
                >
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                  >
                    <Icon size={25} />
                  </span>

                  <h3 className="mt-7 text-xl font-extrabold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-blue-100/70">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL RENTAL SERVICES */}

      {popularRentals && (
        <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Browse Our Services"
                title="Find the Right Rental for You"
                description={
                  popularRentals.subtitle ||
                  "Explore our complete collection of rental services."
                }
              />

              <Link
                href="/services"
                className="hidden items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-500 sm:inline-flex"
              >
                Explore All <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mx-auto mb-10 max-w-3xl">
              <Link
                href="/services"
                aria-label="Search all rental services"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#f8faff] px-5 py-5 text-sm text-slate-500 shadow-sm transition hover:border-blue-300 hover:bg-white hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Search size={21} />
                </span>
                <span className="flex-1 font-medium">
                  Search by service or category...
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <ArrowRight size={18} />
                </span>
              </Link>

              {categories.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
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
                      className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-700"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              )}

              <p className="mt-5 text-xs font-medium text-slate-400">
                {services.length} rental services available
              </p>
            </div>

            {services.length > 0 ? (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <article
                    key={service.id}
                    className="rent-card group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:shadow-xl hover:shadow-blue-900/10"
                  >
                    <Link href={`/services/${service.slug}`} className="block">
                      <div className="relative h-56 overflow-hidden bg-slate-100">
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
                          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-lg">
                            <Star size={12} fill="currentColor" />
                            Featured
                          </span>
                        )}

                        <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 shadow-lg transition group-hover:bg-blue-600 group-hover:text-white">
                          <MoveUpRight size={20} />
                        </span>
                      </div>

                      <div className="p-6">
                        {service.category?.name && (
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-blue-600">
                            {service.category.name}
                          </p>
                        )}

                        <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 transition group-hover:text-blue-700">
                          {service.name}
                        </h3>

                        {service.shortDescription && (
                          <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-500">
                            {service.shortDescription}
                          </p>
                        )}

                        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                          <span className="font-bold text-slate-800">
                            {service.priceLabel || "Contact for details"}
                          </span>

                          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                            View Details
                          </span>
                        </div>
                      </div>
                    </Link>

                    <div className="px-6 pb-6">
                      <Link
                        href={`/booking?service=${service.id}`}
                        className="block rounded-full bg-[#102b50] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-blue-600"
                      >
                        Book This Service
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-12 text-center">
                <p className="font-bold text-slate-800">
                  No rental services available yet.
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Please check back soon for our latest services.
                </p>
              </div>
            )}

            {popularRentals.body && (
              <p className="mx-auto mt-10 max-w-3xl whitespace-pre-wrap text-center text-sm leading-8 text-slate-500">
                {popularRentals.body}
              </p>
            )}
          </div>
        </section>
      )}

      {/* GALLERY */}

      <section
        id="gallery"
        className="bg-[#f4f8ff] px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Gallery"
              title="Explore Our Collection"
              description="Take a closer look at our rental services and available collections."
            />

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
            >
              View Gallery <ArrowRight size={18} />
            </Link>
          </div>

          {galleryItems.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {galleryItems.map((item, index) => (
                <article
                  key={item.id}
                  className={`rent-card group relative overflow-hidden rounded-3xl bg-slate-200 ${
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

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a33]/90 via-[#071a33]/10 to-transparent opacity-90 transition group-hover:opacity-100" />

                    <div className="absolute bottom-0 left-0 w-full p-4 sm:p-7">
                      {item.category && (
                        <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                          {item.category}
                        </span>
                      )}

                      <h3 className="text-base font-extrabold text-white sm:text-xl">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/75 sm:text-sm">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-blue-700 opacity-0 shadow-lg transition group-hover:opacity-100">
                      <MoveUpRight size={18} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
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
        <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-700">
                <Star size={13} />
                Customer Experiences
              </div>

              <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-[48px]">
                {customerReviews.title || "What Our Customers Say"}
              </h2>

              {customerReviews.subtitle && (
                <p className="mt-5 leading-8 text-slate-500">
                  {customerReviews.subtitle}
                </p>
              )}
            </div>

            {customerReviews.imageUrl && (
              <div className="rent-card group relative mb-12 h-64 overflow-hidden rounded-3xl bg-slate-100 sm:h-96">
                <Image
                  src={customerReviews.imageUrl}
                  alt={customerReviews.title || "Customer Reviews"}
                  fill
                  quality={85}
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="rent-image object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102b50]/40 to-transparent" />
              </div>
            )}

            {testimonials.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <article
                    key={testimonial.id}
                    className="rent-card rounded-3xl border border-slate-100 bg-[#f8faff] p-7 hover:bg-white hover:shadow-xl hover:shadow-blue-900/10"
                  >
                    <div className="mb-6 flex gap-1 text-amber-400">
                      {Array.from(
                        {
                          length: Math.min(
                            5,
                            Math.max(0, testimonial.rating ?? 5)
                          ),
                        },
                        (_, index) => (
                          <Star
                            key={index}
                            size={17}
                            fill="currentColor"
                          />
                        )
                      )}
                    </div>

                    <p className="text-sm leading-8 text-slate-600">
                      “{testimonial.message}”
                    </p>

                    <div className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-5">
                      {testimonial.photoUrl ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-200">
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
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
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
                            {[
                              testimonial.customerRole,
                              testimonial.companyName,
                            ]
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
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
                Customer reviews will be displayed here soon.
              </div>
            )}

            {customerReviews.body && (
              <p className="mx-auto mt-9 max-w-3xl whitespace-pre-wrap text-center leading-8 text-slate-500">
                {customerReviews.body}
              </p>
            )}

            <div className="mt-10 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Share Your Experience <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT CTA */}

      <section
        id="contact"
        className="bg-[#f4f8ff] px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#102b50] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
              <Clock3 size={14} />
              Let's Get Started
            </div>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Find What You Need?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100/75 sm:text-base">
              We are here to help you explore rental solutions and find the
              right option. Get in touch with our team today.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-9 py-4 text-sm font-extrabold text-[#102b50] shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Get In Touch
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* OTHER CMS SECTIONS */}

      {otherSections.map((section) => (
        <section
          key={section.id}
          className="bg-white px-5 py-20 sm:px-8 lg:py-24"
        >
          <div className="mx-auto max-w-7xl text-center">
            {section.title && (
              <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                {section.title}
              </h2>
            )}

            {section.subtitle && (
              <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-500">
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
                  className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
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
