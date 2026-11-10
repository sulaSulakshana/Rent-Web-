
import Link from "next/link";
import { connection } from "next/server";
import { getPublishedFAQs } from "@/lib/prisma/faqs";

export const instant = false;

export default async function FAQsPage() {
  await connection();

  const faqs = await getPublishedFAQs();

  const categories = Array.from(
    new Set(
      faqs.map((faq) => faq.category || "General")
    )
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Rent.lk Support
          </p>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Find answers to common questions about our rental services.
            We are here to make your rental experience easier.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          {faqs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <div className="text-5xl">❓</div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                No FAQs Available
              </h2>
              <p className="mt-3 text-slate-600">
                Frequently asked questions will be available here soon.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {categories.map((category) => {
                const categoryFAQs = faqs.filter(
                  (faq) => (faq.category || "General") === category
                );

                return (
                  <div key={category}>
                    <h2 className="mb-5 text-2xl font-bold text-slate-900">
                      {category}
                    </h2>

                    <div className="space-y-4">
                      {categoryFAQs.map((faq) => (
                        <details
                          key={faq.id}
                          className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300"
                        >
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                            <span>{faq.question}</span>

                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-700 transition group-open:rotate-45">
                              +
                            </span>
                          </summary>

                          <div className="mt-5 border-t border-slate-100 pt-4 leading-7 text-slate-600">
                            {faq.answer}
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-16 rounded-3xl bg-blue-950 p-8 text-center text-white sm:p-12">
            <h2 className="text-2xl font-bold">
              Still Have Questions?
            </h2>

            <p className="mt-3 text-blue-100">
              Contact our team. We will be happy to help you.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-blue-100"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
