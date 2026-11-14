
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  ArrowUpRight,
  Images,
  Sparkles,
  Camera,
  Grid3X3,
  Eye,
  Star,
} from "lucide-react";

import { getPublishedGalleryItems } from "@/lib/prisma/gallery";

export const instant = false;

export default async function GalleryPage() {
  await connection();

  // Existing CMS query - unchanged
  const galleryItems = await getPublishedGalleryItems();

  const featuredItems = galleryItems.filter((item) => item.isFeatured);
  const regularItems = galleryItems.filter((item) => !item.isFeatured);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B36]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_20%,rgba(37,99,235,0.45),transparent_35%),radial-gradient(circle_at_90%_80%,rgba(14,165,233,0.25),transparent_35%)]" />

        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full border border-blue-300/10" />
        <div className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-blue-300/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              <Sparkles size={15} />
              Discover Rent.lk
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
            </div>

            <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Moments.
              <span className="block text-blue-400">Collections.</span>
              <span className="block">Possibilities.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Explore the Rent.lk visual collection. Discover our rental
              services, featured collections and experiences all in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#gallery-collection"
                className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Explore Gallery
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Our Services
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-7">
              <div>
                <p className="text-3xl font-black text-white">
                  {galleryItems.length}
                </p>
                <p className="mt-1 text-sm text-blue-200/70">
                  Gallery Images
                </p>
              </div>

              <div className="h-12 w-px bg-white/15" />

              <div>
                <p className="text-3xl font-black text-white">
                  {featuredItems.length}
                </p>
                <p className="mt-1 text-sm text-blue-200/70">
                  Featured Items
                </p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-blue-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur">
              <div className="relative min-h-[390px] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-500 via-blue-700 to-[#071B36] sm:min-h-[470px]">
                {galleryItems[0] && (
                  <Image
                    src={galleryItems[0].imageUrl}
                    alt={galleryItems[0].altText || galleryItems[0].title}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover opacity-75"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#071B36] via-[#071B36]/20 to-blue-950/10" />

                <div className="absolute left-7 top-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur">
                  <Camera size={27} />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-300">
                    THE RENT.LK COLLECTION
                  </p>

                  <h2 className="mt-4 max-w-sm text-4xl font-black leading-tight text-white sm:text-5xl">
                    Explore Our World.
                  </h2>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-blue-100/80">
                    A closer look at the services and collections we offer.
                  </p>

                  <div className="mt-7 flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <span className="h-9 w-9 rounded-full border-2 border-white/50 bg-blue-300" />
                      <span className="h-9 w-9 rounded-full border-2 border-white/50 bg-cyan-300" />
                      <span className="h-9 w-9 rounded-full border-2 border-white/50 bg-indigo-300" />
                    </div>

                    <span className="text-xs font-semibold text-white/80">
                      Discover the collection
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Images size={23} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Visual Stories</p>
                <p className="text-xs text-slate-500">
                  Explore Rent.lk
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY INTRO */}
      <section
        id="gallery-collection"
        className="scroll-mt-24 bg-slate-50 px-6 py-20 sm:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Grid3X3 size={15} />
                Visual Collection
              </div>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Explore Our
                <span className="text-blue-600"> Gallery.</span>
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Take a closer look at our published gallery collections and
                discover more about Rent.lk.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Images size={24} />
              </div>

              <div>
                <p className="text-2xl font-black text-slate-950">
                  {galleryItems.length}
                </p>
                <p className="text-xs font-semibold text-slate-500">
                  Published Images
                </p>
              </div>
            </div>
          </div>

          {/* EMPTY STATE */}
          {galleryItems.length === 0 ? (
            <div className="mt-12 rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-20 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-700">
                <Images size={34} />
              </div>

              <h3 className="mt-6 text-2xl font-black text-slate-950">
                Gallery Coming Soon
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                Our latest rental collections and experiences will appear
                here. Please visit again soon.
              </p>

              <Link
                href="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Explore Services <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <>
              {/* FEATURED COLLECTION */}
              {featuredItems.length > 0 && (
                <div className="mt-14">
                  <div className="mb-7 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                      <Star size={22} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                        Handpicked for you
                      </p>
                      <h3 className="mt-1 text-2xl font-black text-slate-950">
                        Featured Collection
                      </h3>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {featuredItems.map((item, index) => (
                      <article
                        key={item.id}
                        className="group relative min-h-[340px] overflow-hidden rounded-[2rem] bg-slate-200 shadow-md transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
                      >
                        <Image
                          src={item.imageUrl}
                          alt={item.altText || item.title}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

                        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-extrabold text-white backdrop-blur">
                          <Star size={14} className="fill-amber-300 text-amber-300" />
                          FEATURED
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                          {item.category && (
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                              {item.category}
                            </p>
                          )}

                          <h4 className="text-2xl font-black text-white sm:text-3xl">
                            {item.title}
                          </h4>

                          {item.description && (
                            <p className="mt-3 max-w-xl line-clamp-2 text-sm leading-7 text-white/80">
                              {item.description}
                            </p>
                          )}

                          <div className="mt-5 flex items-center gap-2 text-sm font-bold text-white">
                            <Eye size={17} />
                            Featured Gallery Item
                          </div>
                        </div>

                        <span className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 opacity-0 shadow-lg transition duration-300 group-hover:rotate-45 group-hover:opacity-100">
                          <ArrowUpRight size={20} />
                        </span>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* ALL GALLERY ITEMS */}
              <div className="mt-16">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                      Discover More
                    </p>
                    <h3 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                      {featuredItems.length > 0
                        ? "More From Our Gallery"
                        : "Our Gallery Collection"}
                    </h3>
                  </div>

                  <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600">
                    {regularItems.length} Images
                  </span>
                </div>

                {regularItems.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                    <p className="text-sm text-slate-500">
                      All published gallery items are currently featured.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {regularItems.map((item, index) => (
                      <article
                        key={item.id}
                        className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                      >
                        <div className="relative h-72 overflow-hidden bg-slate-100">
                          <Image
                            src={item.imageUrl}
                            alt={item.altText || item.title}
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition duration-700 group-hover:scale-110"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                          <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur">
                            <span className="text-xs font-black">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>

                          {item.category && (
                            <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
                              {item.category}
                            </span>
                          )}

                          <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-700 opacity-0 shadow-lg transition group-hover:rotate-45 group-hover:opacity-100">
                            <ArrowUpRight size={19} />
                          </div>
                        </div>

                        <div className="p-6">
                          <h4 className="text-xl font-extrabold text-slate-950 transition group-hover:text-blue-700">
                            {item.title}
                          </h4>

                          {item.description && (
                            <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-500">
                              {item.description}
                            </p>
                          )}

                          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                              Rent.lk Gallery
                            </span>

                            <span className="flex items-center gap-1 text-xs font-bold text-blue-700">
                              Collection
                              <ArrowRight size={14} />
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 sm:px-10 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-700 px-7 py-16 shadow-xl shadow-blue-900/10 sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-blue-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-100">
                Your Next Rental Starts Here
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                Found Something
                <span className="block text-blue-200">You Like?</span>
              </h2>

              <p className="mt-5 leading-8 text-blue-100">
                Explore our rental services or contact our team to find the
                right option for your needs.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                View Services <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Us <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
