import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { prisma } from "@/lib/prisma/client";

export const instant = false;

type BlogDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  await connection();

  const { slug } = await params;

  // Existing database lookup and publication guard are unchanged.
  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const publishedDate = post.publishedAt || post.createdAt;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="bg-white px-5 pb-10 pt-32 sm:px-8 sm:pb-14">
        <div className="mx-auto max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-blue-200 hover:text-blue-700"><ArrowLeft size={16} /> Back to blog</Link>
          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700">Rent.lk insights</p>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2"><CalendarDays size={15} className="text-blue-600" /> Published {new Date(publishedDate).toLocaleDateString("en-GB")}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>Rent.lk Blog</span>
          </div>
        </div>
      </section>

      {post.coverImageUrl && (
        <section className="px-5 sm:px-8">
          <div className="relative mx-auto h-[260px] max-w-5xl overflow-hidden rounded-3xl bg-slate-200 shadow-lg sm:h-[420px]">
            <Image src={post.coverImageUrl} alt={post.title} fill priority unoptimized sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>
        </section>
      )}

      <section className="px-5 py-10 sm:px-8 sm:py-14">
        <article className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_45px_rgba(15,23,42,0.05)] sm:p-12">
          {post.excerpt && <div className="mb-9 rounded-2xl border-l-4 border-blue-600 bg-blue-50 px-6 py-5"><p className="text-lg leading-8 text-slate-700">{post.excerpt}</p></div>}
          <div className="whitespace-pre-wrap break-words text-base leading-8 text-slate-700">{post.content}</div>
          <div className="mt-12 border-t border-slate-100 pt-8">
            <p className="text-xl font-black text-slate-950">Looking for a rental?</p>
            <p className="mt-2 leading-7 text-slate-600">Explore our rental services or contact our team for assistance.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700">Explore services <ArrowRight size={17} /></Link>
              <Link href="/contact" className="rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">Contact us</Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
