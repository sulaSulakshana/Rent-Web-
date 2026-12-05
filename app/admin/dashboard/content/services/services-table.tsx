"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Package,
  Filter,
} from "lucide-react";

import ServiceForm from "./service-form";
import ServiceDeleteButton from "./service-delete-button";
import ServiceStatusButton from "./service-status-button";

type ServiceStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

type ServiceCategory = {
  id: string;
  name: string;
};

type Service = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  imageUrl: string | null;
  priceLabel: string | null;
  status: ServiceStatus;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: Date;
  category: ServiceCategory;
};

type ServicesTableProps = {
  services: Service[];
  categories: ServiceCategory[];
};

export default function ServicesTable({
  services,
  categories,
}: ServicesTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredServices = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return services.filter((service) => {
      const matchesSearch =
        !search ||
        service.name.toLowerCase().includes(search) ||
        service.slug.toLowerCase().includes(search) ||
        service.category.name.toLowerCase().includes(search);

      const matchesCategory =
        categoryFilter === "ALL" ||
        service.categoryId === categoryFilter;

      const matchesStatus =
        statusFilter === "ALL" ||
        service.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [services, searchTerm, categoryFilter, statusFilter]);

  function getStatusStyle(status: ServiceStatus) {
    switch (status) {
      case "PUBLISHED":
        return "bg-green-50 text-green-700 border-green-200";
      case "ARCHIVED":
        return "bg-gray-100 text-gray-600 border-gray-200";
      default:
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
    }
  }

  function getStatusLabel(status: ServiceStatus) {
    switch (status) {
      case "PUBLISHED":
        return "Published";
      case "ARCHIVED":
        return "Archived";
      default:
        return "Draft";
    }
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search services..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value)
              }
              className="h-10 w-full min-w-44 rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-auto"
            >
              <option value="ALL">All Categories</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="h-10 w-full min-w-36 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-500 sm:w-auto"
          >
            <option value="ALL">All Statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredServices.length}
          </span>{" "}
          of {services.length} services
        </p>
      </div>

      {/* Mobile Services Cards */}
      <div className="space-y-3 md:hidden">
        {filteredServices.length > 0 ? (
          filteredServices.map((service) => (
            <article
              key={service.id}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                  {service.imageUrl ? (
                    <img
                      src={service.imageUrl}
                      alt={service.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package className="h-5 w-5 text-gray-400" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-semibold text-gray-900">
                    {service.name}
                  </h3>
                  <p className="mt-1 break-all text-xs text-gray-500">
                    {service.slug}
                  </p>
                  {service.isFeatured && (
                    <span className="mt-2 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                      Featured
                    </span>
                  )}
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2 py-1 text-[10px] font-medium ${getStatusStyle(
                    service.status
                  )}`}
                >
                  {getStatusLabel(service.status)}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                <div>
                  <dt className="text-[11px] text-gray-500">Category</dt>
                  <dd className="mt-1 text-sm font-medium text-gray-800">
                    {service.category.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-gray-500">Price</dt>
                  <dd className="mt-1 text-sm font-medium text-gray-800">
                    {service.priceLabel || "Not specified"}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <ServiceStatusButton
                  id={service.id}
                  status={service.status}
                />
                <div className="flex items-center gap-2">
                  <ServiceForm
                    categories={categories}
                    service={service}
                  />
                  <ServiceDeleteButton
                    id={service.id}
                    name={service.name}
                  />
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
            <Package className="mx-auto mb-3 h-10 w-10 text-gray-300" />
            <p className="font-semibold text-gray-700">No services found</p>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter options.
            </p>
          </div>
        )}
      </div>

      {/* Desktop Services Table */}
      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Service
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Category
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Price
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Change Status
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredServices.length > 0 ? (
                filteredServices.map((service) => (
                  <tr
                    key={service.id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* Service Details */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                          {service.imageUrl ? (
                            <img
                              src={service.imageUrl}
                              alt={service.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Package className="h-5 w-5 text-gray-400" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900">
                            {service.name}
                          </p>

                          <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                            {service.slug}
                          </p>

                          {service.isFeatured && (
                            <span className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                              Featured
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-700">
                        {service.category.name}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4">
                      <span className="text-sm font-medium text-gray-700">
                        {service.priceLabel || "Not specified"}
                      </span>
                    </td>

                    {/* Current Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                          service.status
                        )}`}
                      >
                        {getStatusLabel(service.status)}
                      </span>
                    </td>

                    {/* Status Control */}
                    <td className="px-5 py-4">
                      <ServiceStatusButton
                        id={service.id}
                        status={service.status}
                      />
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <ServiceForm
                          categories={categories}
                          service={service}
                        />

                        <ServiceDeleteButton
                          id={service.id}
                          name={service.name}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <Package className="mb-3 h-10 w-10 text-gray-300" />

                      <p className="font-semibold text-gray-700">
                        No services found
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Try changing your search or filter options.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}