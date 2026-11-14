import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, CircleHelp, MessageCircle } from "lucide-react";
import { getPublishedFAQs } from "@/lib/prisma/faqs";

export const instant = false;

export default async function FAQsPage() {
  await connection();

  // Existing CMS query and category grouping are unchanged.
  const faqs = await getPublishedFAQs();
  const categories = Array.from(new Set(faqs.map((faq) => faq.category || "General")));

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="bg-white px-5 pb-12 pt-32 text-center sm:px-8 sm:pb-16">
        <div className="mx-auto max-w-3xl">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><CircleHelp size={27} /></span>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700">Rent.lk support</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">How can we help?</h1>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">Find answers to common questions about our rental services and booking process.</p>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl">
          {faqs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <CircleHelp className="mx-auto text-blue-600" size={34} />
              <h2 className="mt-5 text-xl font-bold text-slate-900">No FAQs published yet</h2>
              <p className="mt-2 text-sm text-slate-500">Frequently asked questions will appear here when they are published.</p>
            </div>
          ) : (
            <div className="space-y-10">
              {categories.map((category) => {
                const categoryFAQs = faqs.filter((faq) => (faq.category || "General") === category);
                return (
                  <section key={category}>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-7 w-1 rounded-full bg-blue-600" />
                      <h2 className="text-xl font-extrabold text-slate-950">{category}</h2>
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">{categoryFAQs.length}</span>
                    </div>
                    <div className="space-y-3">
                      {categoryFAQs.map((faq) => (
                        <details key={faq.id} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition open:border-blue-200 open:shadow-md sm:p-6">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900 marker:hidden">
                            <span>{faq.question}</span>
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-lg font-medium text-blue-700 transition group-open:rotate-45">+</span>
                          </summary>
                          <div className="mt-5 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">{faq.answer}</div>
                        </details>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          <div className="mt-14 rounded-3xl bg-blue-700 p-7 text-white shadow-xl shadow-blue-900/10 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-100"><MessageCircle size={15} /> Still need help?</span>
                <h2 className="mt-3 text-2xl font-black">Talk to our team.</h2>
                <p className="mt-2 text-sm leading-7 text-blue-100">We&apos;re happy to help with your rental questions.</p>
              </div>
              <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-50">Contact us <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
