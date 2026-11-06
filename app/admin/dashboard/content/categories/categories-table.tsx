"use client";

import { useMemo, useState } from "react";
import CategoryForm from "./category-form";
import CategoryDeleteButton from "./category-delete-button";
import CategoryStatusButton from "./category-status-button";

type CategoryData = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
};

type CategoriesTableProps = {
  categories: CategoryData[];
};

export default function CategoriesTable({
  categories,
}: CategoriesTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        category.name.toLowerCase().includes(searchText) ||
        category.slug.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && category.isActive) ||
        (statusFilter === "inactive" && !category.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* TABLE HEADER */}
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-bold text-slate-900">
          All Categories
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Search and manage your rental service categories.
        </p>

        {/* SEARCH AND FILTER */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">

          <div className="flex-1">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search category name or slug..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="sm:w-48">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All Categories</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>
          </div>

        </div>

        <p className="mt-3 text-xs text-slate-500">
          Showing {filteredCategories.length} of {categories.length} categories
        </p>
      </div>

      {/* CATEGORY TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-4">Category Name</th>
              <th className="px-6 py-4">Slug</th>
              <th className="px-6 py-4">Sort Order</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created Date</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <tr
                  key={category.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4 font-semibold text-slate-900">
                    {category.name}
                  </td>

                  <td className="px-6 py-4 text-slate-500">
                    {category.slug}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {category.sortOrder}
                  </td>

                  <td className="px-6 py-4">
                    <CategoryStatusButton
                      categoryId={category.id}
                      isActive={category.isActive}
                    />
                  </td>

                  <td className="px-6 py-4 text-slate-500">
                    {new Intl.DateTimeFormat("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      timeZone: "Asia/Colombo",
                    }).format(category.createdAt)}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <CategoryForm category={category} />

                      <CategoryDeleteButton
                        categoryId={category.id}
                        categoryName={category.name}
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-slate-500"
                >
                  {search || statusFilter !== "all"
                    ? "No matching categories found."
                    : "No service categories found."}
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}