
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma/client";

export const instant = false;

type BlogDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  await connection();

  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: {
      slug,
    },
  });

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const publishedDate = post.publishedAt || post.createdAt;

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-white"
          >
            <span>←</span> Back to Blog
          </Link>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Rent.lk Insights
          </p>

          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            {post.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-blue-100">
            <span>
              Published on{" "}
              {new Date(publishedDate).toLocaleDateString("en-GB")}
            </span>
            <span>•</span>
            <span>Rent.lk Blog</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-14">
        <article className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-12">
          {post.excerpt && (
            <div className="mb-10 rounded-2xl border-l-4 border-blue-600 bg-blue-50 p-6">
              <p className="text-lg leading-8 text-slate-700">
                {post.excerpt}
              </p>
            </div>
          )}

          <div className="whitespace-pre-wrap break-words text-base leading-8 text-slate-700">
            {post.content}
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8">
            <p className="text-lg font-bold text-slate-900">
              Need Help Finding a Rental?
            </p>

            <p className="mt-2 text-slate-600">
              Explore our rental services or contact our team for assistance.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Explore Services
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
