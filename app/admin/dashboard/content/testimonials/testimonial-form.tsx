
"use client";

import { useState } from "react";

type TestimonialFormData = {
  customerName: string;
  customerRole: string;
  companyName: string;
  message: string;
  rating: number;
  photoUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
  sortOrder: number;
};

type TestimonialFormProps = {
  onSubmit: (data: TestimonialFormData) => Promise<void>;
};

const initialData: TestimonialFormData = {
  customerName: "",
  customerRole: "",
  companyName: "",
  message: "",
  rating: 5,
  photoUrl: "",
  isPublished: false,
  isFeatured: false,
  sortOrder: 0,
};

export default function TestimonialForm({
  onSubmit,
}: TestimonialFormProps) {
  const [formData, setFormData] = useState(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function updateField<K extends keyof TestimonialFormData>(
    field: K,
    value: TestimonialFormData[K]
  ) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.customerName.trim() || !formData.message.trim()) {
      setError("Customer name and message are required.");
      return;
    }

    if (
      !Number.isInteger(formData.rating) ||
      formData.rating < 1 ||
      formData.rating > 5
    ) {
      setError("Rating must be between 1 and 5.");
      return;
    }

    if (
      !Number.isInteger(formData.sortOrder) ||
      formData.sortOrder < 0
    ) {
      setError("Display order must be a valid positive number.");
      return;
    }

    setIsSaving(true);

    try {
      await onSubmit(formData);
      setFormData(initialData);
      setSuccess("Testimonial created successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create testimonial."
      );
    } finally {
      setIsSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Customer Name *
          </label>
          <input
            value={formData.customerName}
            onChange={(e) => updateField("customerName", e.target.value)}
            maxLength={150}
            required
            placeholder="Enter customer name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Customer Role
          </label>
          <input
            value={formData.customerRole}
            onChange={(e) => updateField("customerRole", e.target.value)}
            maxLength={150}
            placeholder="e.g. Business Owner"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Company Name
          </label>
          <input
            value={formData.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            maxLength={150}
            placeholder="Enter company name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Rating
          </label>
          <select
            value={formData.rating}
            onChange={(e) => updateField("rating", Number(e.target.value))}
            className={inputClass}
          >
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} / 5
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Photo URL
          </label>
          <input
            type="url"
            value={formData.photoUrl}
            onChange={(e) => updateField("photoUrl", e.target.value)}
            placeholder="https://example.com/photo.jpg"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Display Order
          </label>
          <input
            type="number"
            min={0}
            value={formData.sortOrder}
            onChange={(e) => updateField("sortOrder", Number(e.target.value))}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">
          Testimonial Message *
        </label>
        <textarea
          value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
          required
          rows={4}
          placeholder="Enter customer feedback..."
          className={inputClass}
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={formData.isPublished}
            onChange={(e) => updateField("isPublished", e.target.checked)}
            className="h-4 w-4"
          />
          Published
        </label>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={formData.isFeatured}
            onChange={(e) => updateField("isFeatured", e.target.checked)}
            className="h-4 w-4"
          />
          Featured
        </label>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-600">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSaving ? "Saving..." : "Add Testimonial"}
      </button>
    </form>
  );
}
