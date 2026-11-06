
"use client";

import { useMemo, useState } from "react";

type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  sortOrder: number;
  isPublished: boolean;
};

type FAQSearchProps = {
  faqs: FAQ[];
};

export default function FAQSearch({ faqs }: FAQSearchProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [category, setCategory] = useState("ALL");

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        faqs
          .map((faq) => faq.category?.trim())
          .filter((value): value is string => Boolean(value))
      )
    ).sort();
  }, [faqs]);

  const filteredFAQs = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesSearch =
        !searchText ||
        faq.question.toLowerCase().includes(searchText) ||
        faq.answer.toLowerCase().includes(searchText) ||
        (faq.category || "").toLowerCase().includes(searchText);

      const matchesStatus =
        status === "ALL" ||
        (status === "PUBLISHED" && faq.isPublished) ||
        (status === "UNPUBLISHED" && !faq.isPublished);

      const matchesCategory =
        category === "ALL" || faq.category === category;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      );
    });
  }, [faqs, search, status, category]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search question, answer or category..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="ALL">All Statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="UNPUBLISHED">Unpublished</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="ALL">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs text-gray-500">
        Showing {filteredFAQs.length} of {faqs.length} FAQs
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-3 font-medium">Question</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Order</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredFAQs.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-8 text-center text-gray-500"
                >
                  No matching FAQs found.
                </td>
              </tr>
            ) : (
              filteredFAQs.map((faq) => (
                <tr key={faq.id} className="hover:bg-gray-50">
                  <td className="max-w-md px-5 py-4 font-medium text-gray-900">
                    {faq.question}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {faq.category || "General"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        faq.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {faq.isPublished
                        ? "Published"
                        : "Unpublished"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {faq.sortOrder}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <FAQEditButton faq={faq} />
                      <FAQStatusButton
                        id={faq.id}
                        isPublished={faq.isPublished}
                      />
                      <FAQDeleteButton id={faq.id} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Keep these imports at the top of the file.
import FAQEditButton from "./faq-edit-button";
import FAQStatusButton from "./faq-status-button";
import FAQDeleteButton from "./faq-delete-button";
