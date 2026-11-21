
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  CarFront,
  Construction,
  CheckCircle2,
  MoveUpRight,
} from "lucide-react";

export default function AboutIntroduction({
  isAboutPage = false,
}: {
  isAboutPage?: boolean;
}) {
  const categories = [
    { icon: Building2, label: "Properties" },
    { icon: CarFront, label: "Vehicles" },
    { icon: Construction, label: "Equipment" },
  ];

  return (
    <section
      id={isAboutPage ? undefined : "about"}
      className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-100/60 blur-[110px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-50/70 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* LEFT SIDE - IMAGE */}
        <div className="group relative mx-auto w-full max-w-[580px]">

          {/* Decorative Border */}
          <div className="absolute -inset-3 rounded-[35px] bg-gradient-to-br from-blue-500/20 via-indigo-400/10 to-green-400/20 blur-xl transition duration-500 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-[30px] border border-slate-200/80 bg-white p-2 shadow-[0_25px_70px_rgba(15,40,90,0.12)]">

            {/* Main Image */}
            <div className="relative h-[350px] overflow-hidden rounded-[24px] bg-slate-100 sm:h-[470px]">

              <Image
                src="/images/about%20us.jpg"
                alt="Discover Rent.lk rental services"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/15 via-transparent to-transparent" />

              {/* Top Label */}
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/30 px-4 py-2.5 text-xs font-extrabold tracking-wide text-white shadow-lg backdrop-blur-xl sm:left-7 sm:top-7">
                <ShieldCheck size={16} className="text-green-400" />
                RENT.LK
              </div>

              {/* Image Bottom Content */}
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-9 sm:left-9">

                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
                  About Our Platform
                </p>

                <h3 className="mt-3 max-w-md text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                  Everything You Need, In One Place.
                </h3>

                <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-green-400" />
              </div>
            </div>
          </div>

          {/* Floating Glass Card */}
          <div className="absolute -bottom-7 -right-2 hidden rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_15px_45px_rgba(15,40,90,0.14)] backdrop-blur-2xl sm:block sm:-right-5">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
                <ShieldCheck size={24} />
              </div>

              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  Rent.lk
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Rental Services
                </p>
              </div>

              <CheckCircle2 size={19} className="ml-2 text-green-500" />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="relative pt-3 lg:pt-0">

          {/* Section Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            About Rent.lk
          </div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-black leading-[1.2] tracking-tight text-slate-950 sm:text-4xl lg:text-[48px]">
            A Simpler Way To Find What You Need To Rent.
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-sm font-medium leading-8 text-slate-600 sm:text-base">
            Rent.lk brings rental options together in one convenient place.
            Explore available services, discover different rental solutions
            and connect directly with our team.
          </p>

          {/* Category Glass Cards */}
          <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">

            {categories.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href="/services"
                  className="group relative flex min-w-0 flex-col items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/65 px-2 py-6 text-center shadow-[0_8px_25px_rgba(15,40,90,0.05)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_18px_35px_rgba(37,99,235,0.12)] sm:rounded-3xl sm:py-7"
                >
                  {/* Hover Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-blue-50/0 to-indigo-50/0 opacity-0 transition duration-300 group-hover:opacity-100" />

                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${
                      index === 0
                        ? "bg-blue-50 text-blue-600"
                        : index === 1
                        ? "bg-indigo-50 text-indigo-600"
                        : "bg-green-50 text-green-600"
                    }`}
                  >
                    <Icon size={23} strokeWidth={1.9} />
                  </div>

                  <span className="relative text-[11px] font-extrabold text-slate-700 sm:text-sm">
                    {item.label}
                  </span>

                  <ArrowRight
                    size={14}
                    className="relative text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>

          {/* Additional Information */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100/80 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 p-4 sm:p-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
              <CheckCircle2 size={21} />
            </div>

            <div>
              <p className="text-sm font-extrabold text-slate-900">
                Find the right rental for your needs
              </p>

              <p className="mt-1 text-xs leading-6 text-slate-600">
                Browse different categories and explore available rental options.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href={isAboutPage ? "/services#all-services" : "/about"}
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/30"
          >
            {isAboutPage ? "Explore Our Services" : "Discover Our Story"}

            <MoveUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
