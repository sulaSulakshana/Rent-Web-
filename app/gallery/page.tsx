
import Link from "next/link";
import { connection } from "next/server";
import { getPublishedGalleryItems } from "@/lib/prisma/gallery";

export const instant = false;

export default async function GalleryPage() {
  await connection();

  const galleryItems = await getPublishedGalleryItems();

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-blue-400">
            Discover Rent.lk
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Our Gallery
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Explore our rental collections, services and experiences.
            Discover what makes Rent.lk your rental partner.
          </p>

          <Link
            href="/services"
            className="mt-9 inline-flex rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Explore Our Services →
          </Link>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-slate-50 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
                Visual Collection
              </p>

              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Explore Our Collection
              </h2>

              <p className="mt-4 text-slate-600">
                Discover our published rental gallery.
              </p>
            </div>

            <p className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
              {galleryItems.length} Images
            </p>
          </div>

          {galleryItems.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">
              <div className="text-5xl">🖼️</div>

              <h3 className="mt-5 text-2xl font-bold text-slate-900">
                No Gallery Images Available
              </h3>

              <p className="mt-3 text-slate-600">
                Please check again later for our latest collections.
              </p>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-72 overflow-hidden bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />

                    {item.isFeatured && (
                      <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow">
                        Featured
                      </span>
                    )}

                    {item.category && (
                      <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-slate-950/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                        {item.category}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <span className="text-sm font-semibold text-blue-700">
                        Rent.lk Collection →
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-blue-700 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Looking for a Rental Service?
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Find the right rental solution for your needs with Rent.lk.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              View Services
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-700"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
