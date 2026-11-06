import { getAllServiceCategories } from "@/lib/prisma/service-categories";
import CategoryForm from "./category-form";
import CategoriesTable from "./categories-table";

export const instant = false;

export default async function ServiceCategoriesPage() {
  const categories = await getAllServiceCategories();

  const totalCategories = categories.length;

  const activeCategories = categories.filter(
    (category) => category.isActive
  ).length;

  const inactiveCategories = totalCategories - activeCategories;

  return (
    <div className="mx-auto max-w-7xl">
      {/* PAGE DESCRIPTION */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Manage all your rental service categories.
          </p>
        </div>

        <CategoryForm />
      </div>

      {/* STATISTICS */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* TOTAL CATEGORIES */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {totalCategories}
          </h2>
        </div>

        {/* ACTIVE CATEGORIES */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Active Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {activeCategories}
          </h2>
        </div>

        {/* INACTIVE CATEGORIES */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Inactive Categories
          </p>

          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {inactiveCategories}
          </h2>
        </div>
      </div>

      {/* CATEGORIES TABLE */}
      <CategoriesTable categories={categories} />
    </div>
  );
}