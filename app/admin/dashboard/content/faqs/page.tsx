
import { connection } from "next/server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { getAllFAQs } from "@/lib/prisma/faqs";

import FAQForm from "./faq-form";
import FAQSearch from "./faq-search";
import { createFAQAction } from "./actions";

export const instant = false;

export default async function FAQsManagementPage() {
  await connection();
  await requireAdmin();

  const faqs = await getAllFAQs();

  const publishedFAQs = faqs.filter(
    (faq) => faq.isPublished
  ).length;

  const unpublishedFAQs = faqs.filter(
    (faq) => !faq.isPublished
  ).length;

  async function handleCreateFAQ(data: {
    question: string;
    answer: string;
    category: string;
    sortOrder: number;
    isPublished: boolean;
  }) {
    "use server";

    await createFAQAction(data);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          FAQ Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage frequently asked questions and answers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Total FAQs</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {faqs.length}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Published FAQs</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {publishedFAQs}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Unpublished FAQs</p>
          <p className="mt-2 text-2xl font-bold text-orange-600">
            {unpublishedFAQs}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <h2 className="mb-4 font-semibold text-gray-900">
          Add New FAQ
        </h2>

        <FAQForm onSubmit={handleCreateFAQ} />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            All Frequently Asked Questions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Search, filter and manage your website FAQs.
          </p>
        </div>

        <div className="p-5">
          <FAQSearch faqs={faqs} />
        </div>
      </div>
    </div>
  );
}
