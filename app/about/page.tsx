
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
  Search,
  Target,
  Phone,
  Eye,
} from "lucide-react";

import { getPageBySlug } from "@/lib/prisma/pages";
import { getAllServiceCategories } from "@/lib/prisma/service-categories";
import { getAllServices } from "@/lib/prisma/services";

export const instant = false;

const gettingStartedSteps = [
  {
    number: "01",
    title: "Explore",
    description: "Start with the rental categories and services.",
  },
  {
    number: "02",
    title: "Find your fit",
    description: "Browse the options and choose what suits your needs.",
  },
  {
    number: "03",
    title: "Get in touch",
    description:
      "Contact us to ask about details and availability.",
  },
];

const reasons = [
  {
    icon: Layers3,
    title: "Many categories",
    description:
      "Explore vehicles, properties, event items, equipment, tools and electronics in one place.",
  },
  {
    icon: Search,
    title: "Easy to explore",
    description:
      "Browse our services and find a category that fits what you are looking for.",
  },
  {
    icon: Phone,
    title: "A clear next step",
    description:
      "Get in touch with our team when you need more information about a rental.",
  },
];

export default async function AboutPage() {
  await connection();

  const page = await getPageBySlug("about");

  if (!page || page.status !== "PUBLISHED") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="max-w-lg text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            About Page Not Available
          </h1>

          <p className="mt-4 text-slate-600">
            This page is currently unavailable. Please check back later.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Back to Home
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  const [allServices, allCategories] = await Promise.all([
    getAllServices(),
    getAllServiceCategories(),
  ]);
  const sections = page.sections.filter((section) => {
    if (!section.isVisible) return false;

    const title = section.title?.trim().toLowerCase() ?? "";
    const blockedTitles = [
      "who we are",
      "about rent.lk",
      "about rent.lk -",
      "our story",
      "get to know us better.",
      "making rentals simple",
      "our mission",
      "a better rental experience",
      "our vision",
    ];

    return !blockedTitles.includes(title);
  });
  const publishedServices = allServices.filter(
    (service) =>
      service.status === "PUBLISHED" && service.category.isActive,
  );
  const categories = allCategories.filter(
    (category) =>
      category.isActive &&
      publishedServices.some((service) => service.categoryId === category.id),
  );
  const categoryDescriptions: Record<string, string> = {
    "property-rental":
      "Houses, rooms and other properties available for rent.",
    "event-rental": "Chairs, tables, tents and other items for your events.",
    "equipment-rental":
      "Professional equipment available for short and long-term rent.",
    "tools-machinery-rental":
      "Tools and machinery for construction and other work.",
    "electronics-rental": "Electronic devices and equipment available for rent.",
    "vehicle-rental":
      "Discover reliable and affordable vehicle rental services in Sri Lanka. Choose from cars, vans, SUVs, and other vehicles for your personal, business, and travel needs.",
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative isolate min-h-[650px] overflow-hidden bg-slate-950 lg:min-h-[calc(100vh-5rem)]">
        <Image
          src="/images/about%20us.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center px-6 py-24 sm:px-10 lg:min-h-[calc(100vh-5rem)] lg:px-10 lg:py-32">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              GET TO KNOW RENT.LK
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              More Than Just Rentals.
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                A Better Way.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Discover a simpler way to explore rental solutions. Rent.lk aims
              to connect people with convenient rental opportunities through a
              user-friendly experience.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/services#all-services"
                className="group inline-flex items-center gap-3 rounded-full bg-blue-500 px-7 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-400"
              >
                Browse Our Services
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 font-bold text-white transition duration-300 hover:bg-white hover:text-[#071B36]"
              >
                Contact Us
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-14 grid max-w-lg grid-cols-3 gap-5 border-t border-white/15 pt-7">
              <div>
                <p className="text-2xl font-black text-white sm:text-3xl">
                  Simple
                </p>
                <p className="mt-2 text-xs font-medium text-blue-100/60 sm:text-sm">
                  Easy Experience
                </p>
              </div>

              <div>
                <p className="text-2xl font-black text-white sm:text-3xl">
                  Smart
                </p>
                <p className="mt-2 text-xs font-medium text-blue-100/60 sm:text-sm">
                  Better Solutions
                </p>
              </div>

              <div>
                <p className="text-2xl font-black text-white sm:text-3xl">
                  Better
                </p>
                <p className="mt-2 text-xs font-medium text-blue-100/60 sm:text-sm">
                  Rental Journey
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RENTAL CATEGORIES */}
      <section className="bg-slate-50 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              What you can explore
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Different rentals, all in one place.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Start with a category and discover the services that may suit
              what you need.
            </p>
          </div>

          {categories.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const categoryServices = publishedServices.filter(
                  (service) => service.categoryId === category.id,
                );
                const imageUrl =
                  category.imageUrl ||
                  categoryServices.find((service) => service.imageUrl)
                    ?.imageUrl ||
                  "/images/service.webp";
                const description =
                  categoryDescriptions[category.slug] ||
                  category.description ||
                  `Explore available ${category.name.toLowerCase()} services and find an option that suits your needs.`;

                return (
                  <article
                    key={category.id}
                    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link
                      href={`/services#category-${category.slug}`}
                      className="block"
                    >
                      <div className="relative h-56 overflow-hidden bg-slate-200">
                        <Image
                          src={imageUrl}
                          alt={category.name}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-extrabold text-slate-900">
                          {category.name}
                        </h3>
                        <p className="mt-3 min-h-14 text-sm leading-7 text-slate-600">
                          {description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                          Browse services
                          <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-blue-100 bg-white p-10 text-center">
              <p className="font-bold text-slate-800">
                Rental categories will be displayed here soon.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700"
              >
                Browse services
                <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* GETTING STARTED */}
      <section className="bg-white px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Getting started
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Your next step is simple.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {gettingStartedSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-slate-100 bg-slate-50 p-8"
              >
                <span className="text-sm font-extrabold tracking-widest text-blue-600">
                  {step.number}
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="bg-slate-50 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              What guides us
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Vision &amp; mission
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <article className="rounded-[2rem] bg-[#071B36] p-9 text-white shadow-xl sm:p-12">
              <Target size={32} className="text-cyan-300" />
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
                Our mission
              </p>
              <h3 className="mt-4 text-3xl font-black">Our Mission</h3>
              <p className="mt-5 leading-8 text-blue-100/80">
                To connect customers with suitable rental services.
              </p>
            </article>

            <article className="rounded-[2rem] border border-blue-100 bg-white p-9 shadow-xl sm:p-12">
              <Eye size={32} className="text-blue-600" />
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Our vision
              </p>
              <h3 className="mt-4 text-3xl font-black text-slate-900">
                Our Vision
              </h3>
              <p className="mt-5 leading-8 text-slate-600">
                To become a trusted rental platform in Sri Lanka.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* WHY RENT.LK */}
      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-1 w-10 rounded-full bg-blue-600" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Why Rent.lk
              </span>

              <span className="h-1 w-10 rounded-full bg-blue-600" />
            </div>

            <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Built around a simpler search.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore rental options, find a category and get in touch with
              our team.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-[2rem] border border-slate-100 bg-white p-8 shadow-[0_10px_45px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_20px_55px_rgba(37,99,235,0.12)]"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={30} />
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <span className="text-sm font-bold text-blue-200">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-12 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-24" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CMS ABOUT SECTIONS */}
      {sections.length > 0 && (
        <section className="bg-white px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Our Story
              </span>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                Get to Know Us Better.
              </h2>
            </div>

            <div className="space-y-20">
              {sections.map((section, index) => {
                const hideVisionImage =
                  section.title?.trim().toLowerCase() === "our vision";
                const shouldShowImage = !hideVisionImage && Boolean(section.imageUrl);

                return (
                  <div
                    key={section.id}
                    className={`grid items-center gap-10 lg:gap-16 ${
                      shouldShowImage
                        ? `lg:grid-cols-2 ${
                            index % 2 === 1
                              ? "lg:[&>*:first-child]:order-2"
                              : ""
                          }`
                        : "grid-cols-1"
                    }`}
                  >
                    {shouldShowImage && (
                      <div className="relative overflow-hidden rounded-[2rem] bg-slate-100">
                        <div className="relative h-[300px] sm:h-[420px]">
                          <Image
                            src={section.imageUrl!}
                            alt={section.title ?? "About Rent.lk"}
                            fill
                            unoptimized
                            className="object-cover transition duration-700 hover:scale-105"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="mb-5 flex items-center gap-3">
                        <span className="h-1 w-10 rounded-full bg-blue-600" />

                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                          {section.subtitle || "Our Story"}
                        </span>
                      </div>

                      <h3 className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                        {section.title}
                      </h3>

                      {section.content !== null &&
                        section.content !== undefined && (
                          <div className="mt-7 whitespace-pre-line text-base leading-8 text-slate-600">
                            {typeof section.content === "string"
                              ? section.content
                              : JSON.stringify(section.content)}
                          </div>
                        )}

                      <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-blue-600">
                        <CheckCircle2 size={20} />
                        Building a better rental experience
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
