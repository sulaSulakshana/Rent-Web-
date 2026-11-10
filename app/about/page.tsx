
import Link from "next/link";
import { connection } from "next/server";
import { getPageBySlug } from "@/lib/prisma/pages";

export const instant = false;

export default async function AboutPage() {
  await connection();

  const page = await getPageBySlug("about");

  if (!page || page.status !== "PUBLISHED") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="max-w-xl text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            About Rent.lk
          </h1>
          <p className="mt-3 text-slate-600">
            About page content is currently unavailable.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const sections = page.sections.filter((section) => section.isVisible);

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Discover Rent.lk
          </p>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            {page.title}
          </h1>

          {page.description && (
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
              {page.description}
            </p>
          )}

          <Link
            href="/services"
            className="mt-8 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-blue-100"
          >
            Explore Our Services
          </Link>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          {sections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-slate-600">
                About page content is currently unavailable.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {sections.map((section, index) => (
                <article
                  key={section.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {section.imageUrl ? (
                    <img
                      src={section.imageUrl}
                      alt={section.title || "About Rent.lk"}
                      className="h-64 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-slate-200">
                      <span className="text-5xl">
                        {index === 0 ? "🎯" : index === 1 ? "🚀" : "🏢"}
                      </span>
                    </div>
                  )}

                  <div className="p-8">
                    {section.title && (
                      <h2 className="text-2xl font-bold text-slate-900">
                        {section.title}
                      </h2>
                    )}

                    {section.subtitle && (
                      <p className="mt-3 text-lg font-semibold text-blue-700">
                        {section.subtitle}
                      </p>
                    )}

                    {section.body && (
                      <p className="mt-4 whitespace-pre-wrap leading-8 text-slate-600">
                        {section.body}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-blue-950 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold">
            Let’s Make Renting Simple
          </h2>

          <p className="mt-4 leading-7 text-blue-100">
            Discover convenient rental solutions with Rent.lk.
            We are here to help you find what you need.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="rounded-xl bg-white px-7 py-3 font-semibold text-blue-900 hover:bg-blue-100"
            >
              View Services
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-blue-300 px-7 py-3 font-semibold text-white hover:bg-blue-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
