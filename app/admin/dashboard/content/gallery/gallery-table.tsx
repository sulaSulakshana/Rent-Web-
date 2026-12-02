
"use client";

import { useMemo, useState } from "react";
import GalleryForm from "./gallery-form";
import GalleryDeleteButton from "./gallery-delete-button";
import GalleryStatusButton from "./gallery-status-button";

type GalleryItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  imageUrl: string;
  altText: string | null;
  category: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  sortOrder: number;
  createdAt: Date;
};

type GalleryTableProps = {
  items: GalleryItem[];
};

export default function GalleryTable({
  items,
}: GalleryTableProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(
    null
  );

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        items
          .map((item) => item.category)
          .filter((category): category is string => Boolean(category))
      )
    ).sort();
  }, [items]);

  const filteredItems = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return items.filter((item) => {
      const matchesSearch =
        !searchValue ||
        item.title.toLowerCase().includes(searchValue) ||
        item.slug.toLowerCase().includes(searchValue) ||
        (item.category ?? "").toLowerCase().includes(searchValue) ||
        (item.description ?? "").toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "ALL" ||
        item.category === categoryFilter;

      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [items, search, categoryFilter, statusFilter]);

  return (
    <div className="space-y-5">
      {/* FILTERS */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-gray-200 bg-white p-4 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Search Gallery
          </label>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Category
          </label>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
            Status
          </label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      {/* RESULTS COUNT */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredItems.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900">
            {items.length}
          </span>{" "}
          gallery items
        </p>

        {(search ||
          categoryFilter !== "ALL" ||
          statusFilter !== "ALL") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategoryFilter("ALL");
              setStatusFilter("ALL");
            }}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Image
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Gallery Details
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Category
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Featured
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Sort Order
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-14 text-center"
                  >
                    <div className="text-3xl">🖼️</div>

                    <p className="mt-3 font-semibold text-gray-800">
                      No gallery items found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* IMAGE */}
                    <td className="px-5 py-4">
                      <img
                        src={item.imageUrl}
                        alt={item.altText || item.title}
                        className="h-16 w-20 rounded-lg border border-gray-200 object-cover"
                        loading="lazy"
                      />
                    </td>

                    {/* DETAILS */}
                    <td className="px-5 py-4">
                      <p className="max-w-xs truncate font-semibold text-gray-900">
                        {item.title}
                      </p>

                      <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                        /{item.slug}
                      </p>

                      {item.description && (
                        <p className="mt-1 max-w-xs truncate text-xs text-gray-400">
                          {item.description}
                        </p>
                      )}
                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4">
                      <span className="whitespace-nowrap rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                        {item.category || "Uncategorized"}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <GalleryStatusButton
                        id={item.id}
                        status={item.status}
                      />
                    </td>

                    {/* FEATURED */}
                    <td className="px-5 py-4">
                      {item.isFeatured ? (
                        <span className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                          ★ Featured
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">
                          No
                        </span>
                      )}
                    </td>

                    {/* SORT ORDER */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.sortOrder}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingItem(item)}
                          className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                          Edit
                        </button>

                        <GalleryDeleteButton
                          id={item.id}
                          title={item.title}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT MODAL */}
      {editingItem && (
        <GalleryForm
          item={editingItem}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  );
}
