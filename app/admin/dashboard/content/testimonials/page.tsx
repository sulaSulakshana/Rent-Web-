
import { connection } from "next/server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { getAllTestimonials } from "@/lib/prisma/testimonials";

import TestimonialForm from "./testimonial-form";
import TestimonialTable from "./testimonial-table";

import { createTestimonialAction } from "./actions";

export const instant = false;

export default async function TestimonialsManagementPage() {
  await connection();
  await requireAdmin();

  const testimonials = await getAllTestimonials();

  const publishedCount = testimonials.filter(
    (item) => item.isPublished
  ).length;

  const unpublishedCount =
    testimonials.length - publishedCount;

  const featuredCount = testimonials.filter(
    (item) => item.isFeatured
  ).length;

  async function handleCreateTestimonial(data: {
    customerName: string;
    customerRole: string;
    companyName: string;
    message: string;
    rating: number;
    photoUrl: string;
    isPublished: boolean;
    isFeatured: boolean;
    sortOrder: number;
  }) {
    "use server";

    await createTestimonialAction(data);
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Testimonials Management
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage customer reviews and testimonials.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">
            Total Testimonials
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {testimonials.length}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">
            Published
          </p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {publishedCount}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">
            Unpublished
          </p>

          <p className="mt-2 text-2xl font-bold text-orange-600">
            {unpublishedCount}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">
            Featured
          </p>

          <p className="mt-2 text-2xl font-bold text-blue-600">
            {featuredCount}
          </p>
        </div>
      </div>

      {/* Add Testimonial Form */}
      <div className="rounded-xl border bg-white p-5">
        <h2 className="mb-4 font-semibold text-gray-900">
          Add New Testimonial
        </h2>

        <TestimonialForm
          onSubmit={handleCreateTestimonial}
        />
      </div>

      {/* Testimonials Table with Search & Filters */}
      <div className="rounded-xl border bg-white p-5">
        <div className="mb-5">
          <h2 className="font-semibold text-gray-900">
            All Testimonials
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Search, filter and manage customer feedback.
          </p>
        </div>

        <TestimonialTable testimonials={testimonials} />
      </div>
    </div>
  );
}
