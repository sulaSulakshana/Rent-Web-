
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getPageBySlug } from "@/lib/prisma/pages";

export const instant = false;

export default async function PrivacyPolicyPage() {
  await connection();

  const page = await getPageBySlug("privacy-policy");

  if (!page || page.status !== "PUBLISHED") {
    notFound();
  }

  const sections = page.sections.filter(
    (section) => section.isVisible
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="mb-10 inline-flex font-semibold text-blue-200 transition hover:text-white"
          >
            ← Back to Home
          </Link>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Rent.lk Legal Information
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            {page.title}
          </h1>

          {page.description && (
            <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100">
              {page.description}
            </p>
          )}
        </div>
      </section>

      <section className="px-6 py-14">
        <article className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-12">
          {sections.length === 0 ? (
            <p className="text-slate-600">
              Privacy policy content is currently unavailable.
            </p>
          ) : (
            <div className="space-y-10">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  className="border-b border-slate-100 pb-8 last:border-0 last:pb-0"
                >
                  {section.title && (
                    <h2 className="text-2xl font-bold text-slate-900">
                      {section.title}
                    </h2>
                  )}

                  {section.subtitle && (
                    <h3 className="mt-3 text-lg font-semibold text-blue-700">
                      {section.subtitle}
                    </h3>
                  )}

                  {section.body && (
                    <p className="mt-4 whitespace-pre-wrap leading-8 text-slate-600">
                      {section.body}
                    </p>
                  )}
                </section>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl bg-blue-50 p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Questions About Your Privacy?
            </h2>

            <p className="mt-2 leading-7 text-slate-600">
              Contact our team if you need more information about
              our privacy practices.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Contact Us
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
