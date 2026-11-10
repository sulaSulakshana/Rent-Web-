
import Link from "next/link";
import { connection } from "next/server";
import { getPublishedBlogPosts } from "@/lib/prisma/blog-posts";

export const instant = false;

export default async function BlogPage() {
  await connection();

  // Admin CMS එකෙන් Published කරපු Blog Posts ලබාගැනීම
  const publishedPosts = await getPublishedBlogPosts();

  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-blue-400">
            Rent.lk Insights
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Our Blog & Updates
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Discover helpful articles, rental tips, latest updates and
            information to make your rental experience easier.
          </p>

          <Link
            href="/services"
            className="mt-9 inline-flex rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Explore Our Services →
          </Link>
        </div>
      </section>

      {/* BLOG POSTS */}
      <section className="bg-slate-50 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Latest Articles
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Our Latest Posts
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              Stay informed with useful information and updates from Rent.lk.
            </p>
          </div>

          {publishedPosts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">
              <div className="text-5xl">📝</div>

              <h3 className="mt-5 text-2xl font-bold text-slate-900">
                No Blog Posts Available
              </h3>

              <p className="mt-3 text-slate-600">
                Our latest articles will be available here soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {publishedPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* BLOG IMAGE */}
                  <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-slate-100 to-blue-200">
                    {post.coverImageUrl ? (
                      <img
                        src={post.coverImageUrl}
                        alt={post.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <span className="text-6xl transition duration-500 group-hover:scale-110">
                        📰
                      </span>
                    )}

                    <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white">
                      {post.category?.name ?? "Rent.lk Blog"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-sm font-medium text-blue-600">
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString("en-GB")
                        : new Date(post.createdAt).toLocaleDateString("en-GB")}
                    </p>

                    <h3 className="mt-4 text-xl font-bold leading-8 text-slate-900 transition group-hover:text-blue-700">
                      {post.title}
                    </h3>

                    {post.excerpt && (
                      <p className="mt-4 flex-1 line-clamp-3 leading-7 text-slate-600">
                        {post.excerpt}
                      </p>
                    )}

                    <div className="mt-7 border-t border-slate-100 pt-5">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center font-bold text-blue-700 transition hover:gap-3"
                      >
                        Read Article <span className="ml-2">→</span>
                      </Link>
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
            Need Help Finding a Rental?
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Explore our rental services or contact our team for assistance.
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
