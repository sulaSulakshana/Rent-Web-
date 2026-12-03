
import { connection } from "next/server";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/lib/admin/require-admin";
import { getPageById } from "@/lib/prisma/pages";

import SectionEditButton from "./section-edit-button";
import PageStatusForm from "./page-status-form";
import { pageStatusStyles } from "../page-status";

export const instant = false;

type PageDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PageDetails({
  params,
}: PageDetailsProps) {
  await connection();
  await requireAdmin();

  const { id } = await params;

  const page = await getPageById(id);

  if (!page) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Edit Website Page
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View page information and manage its sections.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-5 text-lg font-semibold text-gray-900">
          Page Information
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Page Title</p>
            <p className="mt-1 font-semibold text-gray-900">
              {page.title}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Page Slug</p>
            <p className="mt-1 font-semibold text-gray-900">
              /{page.slug}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Publishing Status</p>
            <span
              className={`mt-1 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${pageStatusStyles[page.status]}`}
            >
              {page.status}
            </span>
          </div>
          <PageStatusForm
            pageId={page.id}
            currentStatus={page.status}
          />

          <div>
            <p className="text-sm text-gray-500">Total Sections</p>
            <p className="mt-1 font-semibold text-gray-900">
              {page.sections.length}
            </p>
          </div>
        </div>

        {page.description && (
          <div className="mt-5 border-t pt-5">
            <p className="text-sm text-gray-500">Description</p>
            <p className="mt-1 text-gray-800">
              {page.description}
            </p>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            Page Sections
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Edit the content and visibility of each section.
          </p>
        </div>

        {page.sections.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-medium text-gray-700">
              No sections found.
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {page.sections.map((section) => (
              <div key={section.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {section.title || section.sectionKey}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Section Key: {section.sectionKey}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        section.isVisible
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {section.isVisible ? "Visible" : "Hidden"}
                    </span>

                    <SectionEditButton
                      section={section}
                      pageId={page.id}
                    />
                  </div>
                </div>

                {section.subtitle && (
                  <p className="mt-3 text-sm text-gray-600">
                    {section.subtitle}
                  </p>
                )}

                {section.body && (
                  <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">
                    {section.body}
                  </p>
                )}

                {(section.imageUrl || section.sectionKey === "hero") && (
                  <p className="mt-2 break-all text-xs text-blue-600">
                    {section.sectionKey === "hero"
                      ? "Hero video: "
                      : "Image: "}
                    {section.sectionKey === "hero"
                      ? section.imageUrl?.split(/[?#]/, 1)[0]
                          .toLowerCase()
                          .endsWith(".mp4")
                        ? section.imageUrl
                        : "/videos/hero.mp4"
                      : section.imageUrl}
                  </p>
                )}

                <p className="mt-3 text-xs text-gray-400">
                  Display Order: {section.sortOrder}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
