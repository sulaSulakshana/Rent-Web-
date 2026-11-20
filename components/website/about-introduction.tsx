import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function AboutIntroduction({
  isAboutPage = false,
}: {
  isAboutPage?: boolean;
}) {
  return (
    <section
      id={isAboutPage ? undefined : "about"}
      className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 lg:py-20"
    >
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="group relative">
          <div className="relative h-[340px] overflow-hidden rounded-[32px] bg-slate-100 sm:h-[460px]">
            <Image
              src="/images/about%20us.jpg"
              alt="Discover Rent.lk rental services"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition duration-700 group-hover:scale-105"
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

          <div
            aria-hidden="true"
            className="absolute -bottom-6 -right-3 hidden rounded-2xl border border-blue-100 bg-white p-5 shadow-xl sm:block lg:-right-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ShieldCheck size={25} />
            </div>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700">
            About Rent.lk
          </div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[46px]">
            A Simpler Way To Find What You Need To Rent.
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
            Rent.lk brings rental options together in one convenient place.
            Explore available services, discover different rental solutions
            and connect directly with our team.
          </p>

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
            href={isAboutPage ? "/services#all-services" : "/about"}
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            {isAboutPage ? "Explore Our Services" : "Discover Our Story"}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
