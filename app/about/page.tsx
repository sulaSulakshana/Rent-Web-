
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
  Zap,
  Eye,
} from "lucide-react";

import { getPageBySlug } from "@/lib/prisma/pages";

export const instant = false;

const featureItems = [
  {
    icon: ShieldCheck,
    title: "Trusted Solutions",
    description:
      "A reliable rental experience designed around convenience, transparency and confidence.",
  },
  {
    icon: Zap,
    title: "Simple & Convenient",
    description:
      "Explore rental options through a simple and user-friendly experience.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focused",
    description:
      "We focus on making every step of your rental journey easier and more convenient.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Trust",
    description:
      "We believe that trust and transparency are essential to a better rental experience.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We continuously look for better ways to make finding rental solutions easier.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "We value customer needs and aim to create a smooth experience for everyone.",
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

  const sections = page.sections.filter((section) => section.isVisible);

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
                href="/services"
                className="group inline-flex items-center gap-3 rounded-full bg-blue-500 px-7 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-400"
              >
                Explore Our Services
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

      {/* INTRODUCTION */}
      <section className="relative bg-white px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-blue-600" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Who We Are
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
              We Believe Renting Should Be
              <span className="text-blue-600"> Simple.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-600">
              Rent.lk is built around the idea of making rental experiences
              simpler and more accessible. We aim to help people discover
              suitable rental options without unnecessary complications.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Our focus is on convenience, user-friendly access and a better
              way to explore rental solutions. We want every visitor to have a
              clear and comfortable experience when discovering what they need.
            </p>

            <Link
              href="/services"
              className="group mt-9 inline-flex items-center gap-3 font-bold text-blue-600 transition hover:gap-5"
            >
              Discover Our Services
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-3xl bg-blue-100" />

            <div className="relative grid grid-cols-2 gap-4">
              <div className="relative mt-12 min-h-[260px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-blue-800 p-7 text-white shadow-xl">
                <Target size={34} />
                <h3 className="mt-10 text-2xl font-bold">Our Purpose</h3>
                <p className="mt-3 text-sm leading-6 text-blue-100">
                  Making rental discovery easier and more convenient.
                </p>
              </div>

              <div className="relative min-h-[260px] overflow-hidden rounded-[2rem] bg-slate-100 p-7 text-slate-900 shadow-lg">
                <Eye size={34} className="text-blue-600" />
                <h3 className="mt-10 text-2xl font-bold">Our Vision</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Creating a better and more accessible rental experience.
                </p>
              </div>

              <div className="col-span-2 rounded-[2rem] border border-blue-100 bg-blue-50 p-7 sm:p-8">
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                    <Compass size={28} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Our Direction
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      We continue to focus on convenience, clarity and
                      customer-focused rental solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-slate-50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Mission & Vision
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              What Drives Us Forward?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Our direction is guided by a simple goal: creating a better
              rental experience for everyone.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="group rounded-[2rem] bg-[#071B36] p-9 text-white shadow-xl transition duration-300 hover:-translate-y-2 sm:p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500 text-white">
                <Target size={32} />
              </div>

              <p className="mt-9 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
                Our Mission
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Making Renting Easier.
              </h3>

              <p className="mt-5 max-w-lg leading-8 text-blue-100/75">
                To provide a convenient and user-friendly platform that helps
                people explore rental options and discover suitable solutions
                with greater ease.
              </p>
            </div>

            <div className="group rounded-[2rem] border border-blue-100 bg-white p-9 shadow-xl transition duration-300 hover:-translate-y-2 sm:p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Eye size={32} />
              </div>

              <p className="mt-9 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Our Vision
              </p>

              <h3 className="mt-4 text-3xl font-black text-slate-900">
                A Better Rental Future.
              </h3>

              <p className="mt-5 max-w-lg leading-8 text-slate-600">
                To create a trusted and accessible rental experience where
                discovering rental solutions becomes simple, clear and
                convenient.
              </p>
            </div>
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
              What Makes Us Different?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We focus on the things that matter when discovering rental
              solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featureItems.map((item, index) => {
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

      {/* CORE VALUES */}
      <section className="relative overflow-hidden bg-blue-50 px-6 py-24 lg:px-10">
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              What We Believe
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Our Core Values
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              The principles that guide the experience we aim to create.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-white bg-white/90 p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>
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
              {sections.map((section, index) => (
                <div
                  key={section.id}
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative overflow-hidden rounded-[2rem] bg-slate-100">
                    {section.imageUrl ? (
                      <div className="relative h-[300px] sm:h-[420px]">
                        <img
                          src={section.imageUrl}
                          alt={section.title ?? "About Rent.lk"}
                          className="h-full w-full object-cover transition duration-700 hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="flex h-[300px] items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-50 sm:h-[420px]">
                        <Compass size={80} className="text-blue-300" />
                      </div>
                    )}
                  </div>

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
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#071B36] px-6 py-24 lg:px-10">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
              LET'S GET STARTED
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
              Looking for a Better Rental Experience?
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-blue-100/75">
              Explore our services and discover a simpler way to find the
              rental solutions you need.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full bg-blue-500 px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-400"
            >
              Explore Services
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 font-bold text-white transition duration-300 hover:bg-white hover:text-[#071B36]"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
