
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
} from "lucide-react";

import { getPageBySlug } from "@/lib/prisma/pages";

export const instant = false;

const featureItems = [
  {
    icon: ShieldCheck,
    title: "Trusted Solutions",
    description:
      "A reliable rental experience built around convenience and confidence.",
  },
  {
    icon: Zap,
    title: "Simple & Convenient",
    description:
      "Discover rental options through a simple and user-friendly experience.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Focused",
    description:
      "We focus on making every step of your rental journey easier.",
  },
];

export default async function AboutPage() {
  await connection();

  const page = await getPageBySlug("about");

  if (!page || page.status !== "PUBLISHED") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-20">
        <div className="max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <Compass size={30} />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
            About Rent.lk
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            About page content is currently unavailable.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Back to Home <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  const sections = page.sections.filter((section) => section.isVisible);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#071B36]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.45),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(14,165,233,0.25),transparent_35%)]" />

        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-blue-300/10" />
        <div className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-blue-300/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              DISCOVER RENT.LK
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              More Than
              <span className="block text-blue-400">Just Rentals.</span>
              <span className="block">A Better Way.</span>
            </h1>

            {page.description && (
              <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
                {page.description}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Our Services
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Get In Touch
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-extrabold text-white">Simple</p>
                <p className="mt-1 text-sm text-blue-200/70">
                  Rental Experience
                </p>
              </div>

              <div className="h-10 w-px bg-white/15" />

              <div>
                <p className="text-2xl font-extrabold text-white">Reliable</p>
                <p className="mt-1 text-sm text-blue-200/70">
                  Rental Solutions
                </p>
              </div>

              <div className="h-10 w-px bg-white/15" />

              <div>
                <p className="text-2xl font-extrabold text-white">Flexible</p>
                <p className="mt-1 text-sm text-blue-200/70">
                  Choices for You
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-blue-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-500 via-blue-700 to-[#071B36] p-8 sm:min-h-[470px] sm:p-10">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
                <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border-[35px] border-cyan-300/10" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                    <Compass size={30} />
                  </div>

                  <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
                    OUR STORY
                  </p>

                  <h2 className="mt-4 max-w-sm text-4xl font-black leading-tight text-white sm:text-5xl">
                    Making Renting Easier for Everyone.
                  </h2>
                </div>

                <div className="relative mt-12 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300 text-blue-950">
                      <HeartHandshake size={23} />
                    </div>

                    <div>
                      <p className="font-bold text-white">
                        Your Needs Matter
                      </p>
                      <p className="mt-1 text-sm text-blue-100/80">
                        Designed around your rental journey
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">A Better Experience</p>
                <p className="text-xs text-slate-500">
                  Every step made simpler
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-blue-700">
              WHO WE ARE
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              We Believe Renting Should Be
              <span className="text-blue-700"> Simple.</span>
            </h2>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-8 sm:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
              <Lightbulb size={25} />
            </div>

            <p className="text-lg leading-9 text-slate-700">
              Rent.lk is focused on creating a convenient rental experience.
              Our goal is to help people discover rental solutions and connect
              with the services they need through a simple and accessible
              platform.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-slate-50 px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-blue-700">
              WHY RENT.LK
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              What Makes Us Different?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We want to make finding and exploring rental services a more
              convenient experience.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {featureItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="text-4xl font-black text-slate-100">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-12 rounded-full bg-blue-600 transition-all group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CMS ABOUT SECTIONS */}
      <section className="px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-blue-700">
              OUR JOURNEY
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
              Get to Know Us Better.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Learn more about our purpose, values and the ideas behind Rent.lk.
            </p>
          </div>

          {sections.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-10 text-center">
              <p className="text-slate-600">
                About page content is currently unavailable.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {sections.map((section, index) => {
                const reverse = index % 2 !== 0;

                return (
                  <article
                    key={section.id}
                    className={`grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-xl lg:grid-cols-2 ${
                      reverse ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100 sm:min-h-[350px]">
                      {section.imageUrl ? (
                        <img
                          src={section.imageUrl}
                          alt={section.title || "About Rent.lk"}
                          className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full min-h-[280px] items-center justify-center">
                          <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-white text-blue-700 shadow-xl">
                            {index === 0 ? (
                              <Target size={52} />
                            ) : index === 1 ? (
                              <Compass size={52} />
                            ) : (
                              <Users size={52} />
                            )}
                          </div>
                        </div>
                      )}

                      <div className="absolute left-6 top-6 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-blue-800 shadow-sm backdrop-blur">
                        ABOUT RENT.LK
                      </div>
                    </div>

                    <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        {index === 0 ? (
                          <Target size={23} />
                        ) : index === 1 ? (
                          <Lightbulb size={23} />
                        ) : (
                          <HeartHandshake size={23} />
                        )}
                      </div>

                      {section.title && (
                        <h3 className="mt-6 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                          {section.title}
                        </h3>
                      )}

                      {section.subtitle && (
                        <p className="mt-4 text-lg font-bold text-blue-700">
                          {section.subtitle}
                        </p>
                      )}

                      {section.body && (
                        <p className="mt-5 whitespace-pre-wrap text-base leading-8 text-slate-600">
                          {section.body}
                        </p>
                      )}

                      <div className="mt-8 h-1 w-16 rounded-full bg-blue-600" />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-[#071B36] px-6 py-20 text-white sm:px-10 lg:py-24">
        <div className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-cyan-300">
              LET'S GET STARTED
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Let’s Make Renting
              <span className="text-blue-400"> Simple.</span>
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-blue-100/80">
              Discover convenient rental solutions with Rent.lk. Explore our
              services or contact us to find out more.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 lg:flex-col">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
            >
              View Services <ArrowRight size={19} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Contact Us <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
