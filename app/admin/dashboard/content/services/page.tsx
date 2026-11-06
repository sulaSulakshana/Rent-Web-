import { getAllServices } from "@/lib/prisma/services";
import { getAllServiceCategories } from "@/lib/prisma/service-categories";

import ServiceForm from "./service-form";
import ServicesTable from "./services-table";

export const instant = false;

export default async function ServicesPage() {
  const [services, categories] = await Promise.all([
    getAllServices(),
    getAllServiceCategories(),
  ]);

  const totalServices = services.length;

  const publishedServices = services.filter(
    (service) => service.status === "PUBLISHED"
  ).length;

  const draftServices = services.filter(
    (service) => service.status === "DRAFT"
  ).length;

  const archivedServices = services.filter(
    (service) => service.status === "ARCHIVED"
  ).length;

  const featuredServices = services.filter(
    (service) => service.isFeatured
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Services Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create, update and manage all rental services.
          </p>
        </div>

        <ServiceForm categories={categories} />
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Total Services
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {totalServices}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Published
          </p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {publishedServices}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Draft
          </p>
          <p className="mt-2 text-3xl font-bold text-yellow-600">
            {draftServices}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Archived
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-600">
            {archivedServices}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Featured
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-600">
            {featuredServices}
          </p>
        </div>
      </div>

      {/* Services Table */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            All Services
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your rental services and their publishing status.
          </p>
        </div>

        <ServicesTable
          services={services}
          categories={categories.map((category) => ({
            id: category.id,
            name: category.name,
          }))}
        />
      </div>
    </div>
  );
}