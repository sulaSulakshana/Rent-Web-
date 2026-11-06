
import { Suspense } from "react";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/admin/require-admin";
import { getAllBlogCategories } from "@/lib/prisma/blog-categories";

import BlogCategoryForm from "./blog-category-form";
import BlogCategoryEditButton from "./blog-category-edit-button";
import BlogCategoryDeleteButton from "./blog-category-delete-button";

export default function BlogManagementPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-gray-500">
          Loading Blog Management...
        </div>
      }
    >
      <BlogManagementContent />
    </Suspense>
  );
}

async function BlogManagementContent() {
  await connection();
  await requireAdmin();

  const categories = await getAllBlogCategories();

  const totalCategories = categories.length;
  const activeCategories = categories.filter(
    (category) => category.isActive
  ).length;
  const inactiveCategories = totalCategories - activeCategories;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Blog & News Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage blog categories and organize website news articles.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Categories</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {totalCategories}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Categories</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {activeCategories}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Categories</p>
          <p className="mt-2 text-2xl font-bold text-gray-500">
            {inactiveCategories}
          </p>
        </div>
      </div>

      <BlogCategoryForm />

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Blog Categories
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View, edit and delete your blog categories.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-medium text-gray-700">
              No blog categories found.
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Create your first category using the form above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Slug</th>
                  <th className="px-5 py-3">Posts</th>
                  <th className="px-5 py-3">Sort Order</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {category.name}
                      </p>
                      {category.description && (
                        <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                          {category.description}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {category.slug}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {category._count.posts}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {category.sortOrder}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          category.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-wrap justify-end gap-2">
                        <BlogCategoryEditButton category={category} />

                        <BlogCategoryDeleteButton
                          categoryId={category.id}
                          categoryName={category.name}
                          postCount={category._count.posts}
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
    </div>
  );
}
