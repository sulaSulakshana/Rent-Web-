import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, BookOpen, CalendarDays, Newspaper } from "lucide-react";
import { getPublishedBlogPosts } from "@/lib/prisma/blog-posts";

export const instant = false;

export default async function BlogPage() {
  await connection();

  // Keep the existing CMS query and published-post filtering unchanged.
  const publishedPosts = await getPublishedBlogPosts();

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <Image src="/images/blog.jpg" alt="Rent.lk articles and updates" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-slate-950/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-blue-950/25" />
        <div className="relative mx-auto flex min-h-[400px] max-w-7xl items-end px-5 pb-14 pt-36 sm:px-8 sm:pb-20 lg:min-h-[480px]">
          <div className="max-w-3xl rent-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-100 backdrop-blur"><BookOpen size={14} /> Rent.lk insights</span>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">Ideas, updates & <span className="text-blue-300">rental tips.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">Helpful articles and information to make your next rental decision easier.</p>
            <Link href="/services" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700">Explore services <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700">Latest articles</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Explore our latest posts</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">Stay informed with useful information and updates from Rent.lk.</p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600"><Newspaper size={16} className="text-blue-700" /> {publishedPosts.length} articles</div>
          </div>

          {publishedPosts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><Newspaper size={28} /></div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">New articles are on the way</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">Our latest articles and updates will be published here soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {publishedPosts.map((post) => (
                <article key={post.id} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(15,23,42,0.12)]">
                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100">
                    {post.coverImageUrl ? <Image src={post.coverImageUrl} alt={post.title} fill unoptimized sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-blue-300"><Newspaper size={54} strokeWidth={1.2} /></div>}
                    <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-slate-950/65 px-3.5 py-2 text-xs font-bold text-white backdrop-blur">{post.category?.name ?? "Rent.lk Blog"}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500"><CalendarDays size={14} className="text-blue-600" />{new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-GB")}</p>
                    <h3 className="mt-4 text-xl font-extrabold leading-8 text-slate-950 transition group-hover:text-blue-700">{post.title}</h3>
                    {post.excerpt && <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-slate-600">{post.excerpt}</p>}
                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 transition group-hover:gap-3">Read article <ArrowRight size={16} /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[2rem] bg-blue-700 px-7 py-10 text-white sm:px-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Need help finding a rental?</h2>
            <p className="mt-4 leading-7 text-blue-100">Explore our rental services or contact our team for assistance.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 transition hover:bg-blue-50">View services</Link>
            <Link href="/contact" className="rounded-xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
