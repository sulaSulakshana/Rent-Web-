
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createBlogCategoryAction } from "./actions";

export default function BlogCategoryForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [sortOrder, setSortOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function generateSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const order = Number(sortOrder);

    if (!name.trim() || !slug.trim()) {
      setMessage("Category name and slug are required.");
      return;
    }

    if (!Number.isInteger(order) || order < 0) {
      setMessage("Please enter a valid sort order.");
      return;
    }

    setLoading(true);

    try {
      const result = await createBlogCategoryAction({
        name: name.trim(),
        slug: slug.trim(),
        description: description.trim() || null,
        sortOrder: order,
        isActive,
      });

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      setName("");
      setSlug("");
      setDescription("");
      setSortOrder("0");
      setIsActive(true);
      setMessage(result.message);

      router.refresh();
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
    >
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Add Blog Category
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Create a category to organize your blog posts.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category Name *
          </label>
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setSlug(generateSlug(event.target.value));
            }}
            maxLength={150}
            required
            placeholder="e.g. Rental Tips"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Slug *
          </label>
          <input
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            maxLength={180}
            required
            placeholder="rental-tips"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={3}
          placeholder="Short category description..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Sort Order
          </label>
          <input
            type="number"
            min="0"
            step="1"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <label className="flex items-center gap-2 self-end pb-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(event) => setIsActive(event.target.checked)}
            className="h-4 w-4 rounded"
          />
          Active Category
        </label>
      </div>

      {message && (
        <p className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Saving..." : "Add Category"}
      </button>
    </form>
  );
}
