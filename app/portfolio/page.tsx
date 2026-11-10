
import Link from "next/link";
import { connection } from "next/server";
import { getAllPortfolioProjects } from "@/lib/prisma/portfolio";

export const instant = false;

export default async function PortfolioPage() {
  await connection();

  const allProjects = await getAllPortfolioProjects();

  const publishedProjects = allProjects.filter(
    (project) => project.status === "PUBLISHED"
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Rent.lk Portfolio
          </p>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Our Portfolio
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Explore our projects, rental solutions and service experiences.
            Discover how we make rental services easier.
          </p>

          <Link
            href="/services"
            className="mt-8 inline-flex rounded-xl bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-blue-100"
          >
            Explore Our Services
          </Link>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-semibold uppercase tracking-widest text-blue-600">
                Our Work
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Featured Projects
              </h2>
            </div>

            <p className="text-sm text-slate-500">
              {publishedProjects.length} Published Projects
            </p>
          </div>

          {publishedProjects.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <div className="text-5xl">📁</div>

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                No Portfolio Projects Available
              </h2>

              <p className="mt-3 text-slate-600">
                Our projects will be displayed here soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {publishedProjects.map((project) => (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-slate-200">
                    <span className="text-6xl transition duration-300 group-hover:scale-110">
                      🏢
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Rent.lk Project
                    </p>

                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>

                    {project.description && (
                      <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">
                        {project.description}
                      </p>
                    )}

                    {project.projectDate && (
                      <p className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-500">
                        Project Date:{" "}
                        {new Date(project.projectDate).toLocaleDateString("en-GB")}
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
            Looking for a Rental Solution?
          </h2>

          <p className="mt-4 leading-7 text-blue-100">
            Explore our available services or contact our team for assistance.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="rounded-xl bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-blue-100"
            >
              View Services
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-blue-300 px-7 py-3 font-semibold text-white transition hover:bg-blue-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
