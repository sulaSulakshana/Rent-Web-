
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { getPageBySlug } from "@/lib/prisma/pages";
import { getPublishedServices } from "@/lib/prisma/services";
import { getPublishedTestimonials } from "@/lib/prisma/testimonials";
import { getPublishedGalleryItems } from "@/lib/prisma/gallery";

export const instant = false;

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
      <main className="flex min-h-screen items-center justify-center bg-white p-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900">Rent.lk</h1>
          <p className="mt-3 text-slate-600">Welcome to Rent.lk</p>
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

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f8fc] text-slate-900">

      {/* HERO */}
      {hero && (
        <section className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
          <div className="relative mx-auto flex min-h-[480px] max-w-7xl items-center overflow-hidden rounded-[28px] bg-[#102d59] shadow-xl sm:min-h-[540px]">
            <video
              key={heroVideoUrl}
              src={heroVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#071b38]/95 via-[#102d59]/80 to-[#102d59]/20" />

            <div className="relative z-10 w-full px-6 py-20 sm:px-12 lg:px-16">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
                  Welcome to Rent.lk
                </span>

                <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {hero.title}
                </h1>

                {hero.subtitle && (
                  <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                    {hero.subtitle}
                  </p>
                )}

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    href={hero.buttonUrl || "/services"}
                    className="inline-flex items-center rounded-xl bg-blue-500 px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-600"
                  >
                    {hero.buttonText || "Explore Rentals"}
                    <span className="ml-3">→</span>
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center rounded-xl border border-white/60 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white hover:text-slate-900"
                  >
                    Contact Us
                  </Link>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-blue-100">
                  <span>✓ Reliable Rental Services</span>
                  <span>✓ Easy Booking Requests</span>
                  <span>✓ Customer Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CATEGORIES */}
      {categories.length > 0 && (
        <section className="px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Browse Collections
                </p>
                <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  Explore Categories
                </h2>
              </div>

              <Link
                href="/services"
                className="text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                View all services →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {categories.map((category, index) => (
                <Link
                  key={category}
                  href="/services"
                  className="group flex min-h-24 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl transition group-hover:bg-blue-600 group-hover:text-white">
                    {["🚗", "🏠", "💻", "🛋️", "🛠️"][index % 5]}
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {category}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RENTAL SERVICES */}
      {popularRentals && (
        <section className="px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                  Discover Rent.lk
                </p>

                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {popularRentals.title}
                </h2>

                {popularRentals.subtitle && (
                  <p className="mt-3 max-w-2xl leading-7 text-slate-500">
                    {popularRentals.subtitle}
                  </p>
                )}
              </div>

              <Link
                href="/services"
                className="hidden rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white sm:inline-flex"
              >
                View All Services →
              </Link>
            </div>

            {services.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <article
                    key={service.id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="block"
                    >
                      <div className="relative h-56 overflow-hidden bg-slate-100">
                        {service.imageUrl ? (
                          <Image
                            src={service.imageUrl}
                            alt={service.name}
                            fill
                            quality={80}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-6xl text-blue-300">
                            🏠
                          </div>
                        )}

                        {service.isFeatured && (
                          <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-900 shadow">
                            ★ Featured
                          </span>
                        )}
                      </div>

                      <div className="p-5">
                        {service.category?.name && (
                          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                            {service.category.name}
                          </p>
                        )}

                        <h3 className="text-xl font-extrabold text-slate-900 transition group-hover:text-blue-700">
                          {service.name}
                        </h3>

                        {service.shortDescription && (
                          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                            {service.shortDescription}
                          </p>
                        )}

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                          {service.priceLabel ? (
                            <span className="font-extrabold text-blue-700">
                              {service.priceLabel}
                            </span>
                          ) : (
                            <span className="text-sm font-medium text-slate-500">
                              Contact for details
                            </span>
                          )}

                          <span className="text-sm font-bold text-slate-700">
                            View Details →
                          </span>
                        </div>
                      </div>
                    </Link>

                    <div className="px-5 pb-5">
                      <Link
                        href={`/booking?service=${service.id}`}
                        className="block rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
                      >
                        Book This Service
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="font-semibold text-slate-800">
                  No rental services available yet.
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Please check back soon for our latest services.
                </p>
              </div>
            )}

            {popularRentals.body && (
              <p className="mx-auto mt-8 max-w-3xl whitespace-pre-wrap text-center leading-8 text-slate-500">
                {popularRentals.body}
              </p>
            )}

            <div className="mt-8 text-center sm:hidden">
              <Link
                href="/services"
                className="inline-flex rounded-xl bg-blue-600 px-7 py-3 font-bold text-white"
              >
                View All Services →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* GALLERY */}
      <section className="border-y border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Our Gallery
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Explore Our Collection
              </h2>
              <p className="mt-3 text-slate-500">
                Discover our rental services and available collections.
              </p>
            </div>

            <Link
              href="/gallery"
              className="font-bold text-blue-700 hover:text-blue-900"
            >
              View Gallery →
            </Link>
          </div>

          {galleryItems.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryItems.map((item) => (
                <article
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl bg-slate-100"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      fill
                      quality={75}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 w-full p-5">
                      {item.category && (
                        <span className="mb-2 inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                          {item.category}
                        </span>
                      )}

                      <h3 className="text-lg font-extrabold text-white">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="mt-2 line-clamp-2 text-sm text-slate-200">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
              <p className="font-semibold text-slate-800">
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
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-9 text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Customer Experiences
              </p>

              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                {customerReviews.title}
              </h2>

              {customerReviews.subtitle && (
                <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-500">
                  {customerReviews.subtitle}
                </p>
              )}
            </div>

            {customerReviews.imageUrl && (
              <div className="relative mb-10 h-64 overflow-hidden rounded-3xl sm:h-96">
                <Image
                  src={customerReviews.imageUrl}
                  alt={customerReviews.title || "Customer Reviews"}
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            )}

            {testimonials.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <article
                    key={testimonial.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-4 flex gap-1 text-lg text-amber-500">
                      {Array.from(
                        {
                          length: Math.min(
                            5,
                            Math.max(0, testimonial.rating ?? 5)
                          ),
                        },
                        (_, index) => <span key={index}>★</span>
                      )}
                    </div>

                    <p className="leading-7 text-slate-600">
                      “{testimonial.message}”
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                      {testimonial.photoUrl ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                          <Image
                            src={testimonial.photoUrl}
                            alt={testimonial.customerName}
                            fill
                            sizes="48px"
                            quality={70}
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                          {testimonial.customerName.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div>
                        <h3 className="font-bold text-slate-900">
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
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
                Customer reviews will be displayed here soon.
              </div>
            )}

            {customerReviews.body && (
              <p className="mx-auto mt-8 max-w-3xl whitespace-pre-wrap text-center leading-8 text-slate-500">
                {customerReviews.body}
              </p>
            )}

            <div className="mt-8 text-center">
              <Link
                href="/contact"
                className="inline-flex rounded-xl bg-blue-600 px-7 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Share Your Experience →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* OTHER CMS SECTIONS */}
      {otherSections.map((section) => (
        <section key={section.id} className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl text-center">
            {section.title && (
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {section.title}
              </h2>
            )}

            {section.subtitle && (
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
                {section.subtitle}
              </p>
            )}

            {section.imageUrl && (
              <div className="relative mt-9 h-72 overflow-hidden rounded-3xl sm:h-[420px]">
                <Image
                  src={section.imageUrl}
                  alt={section.title || "Rent.lk"}
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            )}

            {section.body && (
              <p className="mx-auto mt-7 max-w-3xl whitespace-pre-wrap leading-8 text-slate-600">
                {section.body}
              </p>
            )}

            {section.buttonText && section.buttonUrl && (
              <div className="mt-8">
                <Link
                  href={section.buttonUrl}
                  className="inline-flex rounded-xl bg-blue-600 px-7 py-3 font-bold text-white transition hover:bg-blue-700"
                >
                  {section.buttonText} →
                </Link>
              </div>
            )}
          </div>
        </section>
      ))}

    </main>
  );
}
