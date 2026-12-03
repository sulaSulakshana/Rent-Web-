
"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Loader2, Save } from "lucide-react";

import AdminActionButton from "@/components/admin/action-button";
import {
  createServiceAction,
  updateServiceAction,
} from "./actions";

// ==========================================
// TYPES
// ==========================================

type CategoryOption = {
  id: string;
  name: string;
};

type ServiceData = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  imageUrl: string | null;
  priceLabel: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  sortOrder: number;
};

type ServiceFormProps = {
  categories: CategoryOption[];
  service?: ServiceData;
};

type FormData = {
  categoryId: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  priceLabel: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  sortOrder: number;
};

// ==========================================
// COMPONENT
// ==========================================

export default function ServiceForm({
  categories,
  service,
}: ServiceFormProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState<FormData>({
    categoryId: "",
    name: "",
    slug: "",
    shortDescription: "",
    description: "",
    imageUrl: "",
    priceLabel: "",
    status: "DRAFT",
    isFeatured: false,
    sortOrder: 0,
  });

  // ==========================================
  // LOAD EDIT DATA
  // ==========================================

  useEffect(() => {
    if (service) {
      setFormData({
        categoryId: service.categoryId,
        name: service.name,
        slug: service.slug,
        shortDescription: service.shortDescription ?? "",
        description: service.description ?? "",
        imageUrl: service.imageUrl ?? "",
        priceLabel: service.priceLabel ?? "",
        status: service.status,
        isFeatured: service.isFeatured,
        sortOrder: service.sortOrder,
      });
    }
  }, [service]);

  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === "sortOrder" ? Number(value) : value,
    }));
  }

  // ==========================================
  // AUTO GENERATE SLUG
  // ==========================================

  function handleNameChange(value: string) {
    const generatedSlug = value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    setFormData((previous) => ({
      ...previous,
      name: value,
      slug: generatedSlug,
    }));
  }

  // ==========================================
  // HANDLE FORM SUBMIT
  // ==========================================

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (!formData.categoryId) {
      setErrorMessage("Please select a service category.");
      return;
    }

    if (!formData.name.trim()) {
      setErrorMessage("Service name is required.");
      return;
    }

    if (!formData.slug.trim()) {
      setErrorMessage("Service slug is required.");
      return;
    }

    const payload = {
      ...formData,
      name: formData.name.trim(),
      slug: formData.slug.trim(),
      shortDescription: formData.shortDescription.trim() || null,
      description: formData.description.trim() || null,
      imageUrl: formData.imageUrl.trim() || null,
      priceLabel: formData.priceLabel.trim() || null,
    };

    startTransition(async () => {
      const result = service
        ? await updateServiceAction(service.id, payload)
        : await createServiceAction(payload);

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      setSuccessMessage(result.message);

      router.refresh();

      if (!service) {
        setFormData({
          categoryId: "",
          name: "",
          slug: "",
          shortDescription: "",
          description: "",
          imageUrl: "",
          priceLabel: "",
          status: "DRAFT",
          isFeatured: false,
          sortOrder: 0,
        });
      }

      setTimeout(() => {
        setIsOpen(false);
        setSuccessMessage("");
      }, 700);
    });
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      {/* OPEN BUTTON */}
      {service ? (
        <AdminActionButton
          variant="edit"
          onClick={() => {
            setErrorMessage("");
            setSuccessMessage("");
            setIsOpen(true);
          }}
        >
          Edit
        </AdminActionButton>
      ) : (
        <button
          type="button"
          onClick={() => {
            setErrorMessage("");
            setSuccessMessage("");
            setIsOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Service
        </button>
      )}

      {/* MODAL */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            {/* MODAL HEADER */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {service ? "Edit Service" : "Add New Service"}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Enter the service information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isPending}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {/* CATEGORY + NAME */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Service Category *
                  </label>

                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Service Name *
                  </label>

                  <input
                    name="name"
                    value={formData.name}
                    onChange={(event) =>
                      handleNameChange(event.target.value)
                    }
                    placeholder="Example: Vehicle Rental"
                    required
                    maxLength={180}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* SLUG */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  URL Slug *
                </label>

                <input
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="vehicle-rental"
                  required
                  maxLength={200}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <p className="mt-1 text-xs text-slate-400">
                  Automatically generated from the service name.
                </p>
              </div>

              {/* SHORT DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Short Description
                </label>

                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  rows={2}
                  maxLength={500}
                  placeholder="Write a short service description..."
                  className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* FULL DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write complete service details..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* IMAGE + PRICE */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Image URL
                  </label>

                  <input
                    name="imageUrl"
                    type="url"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Price Label
                  </label>

                  <input
                    name="priceLabel"
                    value={formData.priceLabel}
                    onChange={handleChange}
                    placeholder="Example: Starting from Rs. 5,000"
                    maxLength={100}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* STATUS + SORT ORDER */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Publishing Status
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Display Order
                  </label>

                  <input
                    name="sortOrder"
                    type="number"
                    min={0}
                    value={formData.sortOrder}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* FEATURED */}
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(event) =>
                    setFormData((previous) => ({
                      ...previous,
                      isFeatured: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-blue-600"
                />

                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    Featured Service
                  </span>

                  <span className="text-xs text-slate-500">
                    Highlight this service on the website.
                  </span>
                </span>
              </label>

              {/* ERROR MESSAGE */}
              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              {/* SUCCESS MESSAGE */}
              {successMessage && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {successMessage}
                </div>
              )}

              {/* FORM BUTTONS */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={isPending}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPending ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} />
                      {service ? "Update Service" : "Create Service"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
