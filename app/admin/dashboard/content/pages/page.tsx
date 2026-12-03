
import { connection } from "next/server";
import Link from "next/link";

import { requireAdmin } from "@/lib/admin/require-admin";
import { getAllPages } from "@/lib/prisma/pages";
import { pageStatusStyles } from "./page-status";

export const instant = false;

export default async function PagesManagementPage() {
  await connection();
  await requireAdmin();

  const pages = await getAllPages();

  const publishedPages = pages.filter(
    (page) => page.status === "PUBLISHED"
  ).length;

  const draftPages = pages.filter(
    (page) => page.status === "DRAFT"
  ).length;

  const archivedPages = pages.filter(
    (page) => page.status === "ARCHIVED"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Website Pages
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your website pages and content.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Total Pages</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {pages.length}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Published Pages</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {publishedPages}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Draft Pages</p>
          <p className="mt-2 text-2xl font-bold text-orange-600">
            {draftPages}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Archived Pages</p>
          <p className="mt-2 text-2xl font-bold text-gray-500">
            {archivedPages}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            All Website Pages
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Click a page title to manage its sections.
          </p>
        </div>

        {pages.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            No website pages found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-3 font-medium">Title</th>
                  <th className="px-5 py-3 font-medium">Slug</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Created</th>
                  <th className="px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {pages.map((page) => (
                  <tr key={page.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium">
                      <Link
                        href={`/admin/dashboard/content/pages/${page.id}`}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {page.title}
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      /{page.slug}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${pageStatusStyles[page.status]}`}
                      >
                        {page.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      {page.createdAt.toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/dashboard/content/pages/${page.id}`}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
                      >
                        Manage Sections
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
