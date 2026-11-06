
"use client";

import { useMemo, useState } from "react";

import TestimonialEditButton from "./testimonial-edit-button";
import TestimonialDeleteButton from "./testimonial-delete-button";
import TestimonialStatusButton from "./testimonial-status-button";
import TestimonialFeaturedButton from "./testimonial-featured-button";

type TestimonialRow = {
  id: string;
  customerName: string;
  customerRole: string | null;
  companyName: string | null;
  message: string;
  rating: number | null;
  photoUrl: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
};

type Props = {
  testimonials: TestimonialRow[];
};

export default function TestimonialTable({
  testimonials,
}: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [featuredFilter, setFeaturedFilter] = useState("all");

  const filteredTestimonials = useMemo(() => {
    return testimonials.filter((item) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        item.customerName.toLowerCase().includes(searchText) ||
        (item.customerRole ?? "").toLowerCase().includes(searchText) ||
        (item.companyName ?? "").toLowerCase().includes(searchText) ||
        item.message.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "published" && item.isPublished) ||
        (statusFilter === "unpublished" && !item.isPublished);

      const matchesFeatured =
        featuredFilter === "all" ||
        (featuredFilter === "featured" && item.isFeatured) ||
        (featuredFilter === "normal" && !item.isFeatured);

      return matchesSearch && matchesStatus && matchesFeatured;
    });
  }, [testimonials, search, statusFilter, featuredFilter]);

  return (
    <div className="space-y-5">
      {/* Search and Filters */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer, company or message..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="unpublished">Unpublished</option>
        </select>

        <select
          value={featuredFilter}
          onChange={(e) => setFeaturedFilter(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All Testimonials</option>
          <option value="featured">Featured</option>
          <option value="normal">Normal</option>
        </select>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredTestimonials.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900">
            {testimonials.length}
          </span>{" "}
          testimonials
        </p>

        <button
          type="button"
          onClick={() => {
            setSearch("");
            setStatusFilter("all");
            setFeaturedFilter("all");
          }}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Clear Filters
        </button>
      </div>

      {/* Table */}
      {filteredTestimonials.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="font-medium text-gray-700">
            No testimonials found.
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Rating</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Featured</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredTestimonials.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {item.customerName}

                    {item.customerRole && (
                      <p className="mt-1 text-xs text-gray-500">
                        {item.customerRole}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-4 text-gray-600">
                    {item.companyName || "-"}
                  </td>

                  <td className="px-4 py-4">
                    {item.rating ?? "-"} / 5
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-col items-start gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          item.isPublished
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.isPublished ? "Published" : "Unpublished"}
                      </span>

                      <TestimonialStatusButton
                        testimonialId={item.id}
                        isPublished={item.isPublished}
                      />
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-col items-start gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          item.isFeatured
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.isFeatured ? "Featured" : "Normal"}
                      </span>

                      <TestimonialFeaturedButton
                        testimonialId={item.id}
                        isFeatured={item.isFeatured}
                      />
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <TestimonialEditButton testimonial={item} />

                      <TestimonialDeleteButton
                        testimonialId={item.id}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
