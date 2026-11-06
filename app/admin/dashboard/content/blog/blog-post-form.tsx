"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { createBlogPostAction } from "./blog-post-actions";
import type { BlogPostInput } from "@/lib/prisma/blog-posts";

type Category = {
  id: string;
  name: string;
};

type Props = {
  categories: Category[];
};

const initialForm: BlogPostInput = {
  categoryId: null,
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImageUrl: "",
  authorName: "",
  status: "DRAFT",
  isFeatured: false,
  sortOrder: 0,
  publishedAt: null,
  seoTitle: "",
  seoDescription: "",
};

export default function BlogPostForm({ categories }: Props) {
  const router = useRouter();

  const [form, setForm] = useState<BlogPostInput>(initialForm);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (form.status === "PUBLISHED" && !form.publishedAt) {
      setForm((previous) => ({
        ...previous,
        publishedAt: new Date(),
      }));
    }

    if (form.status !== "PUBLISHED" && form.publishedAt) {
      setForm((previous) => ({
        ...previous,
        publishedAt: null,
      }));
    }
  }, [form.status, form.publishedAt]);

  function updateField<K extends keyof BlogPostInput>(
    field: K,
    value: BlogPostInput[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function generateSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const result = await createBlogPostAction(form);

      setMessage(result.message);

      if (result.success) {
        setForm(initialForm);
        router.refresh();
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Create Blog Post
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Add a new article or news post to your website.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Post Title *
            </label>
            <input
              required
              maxLength={200}
              value={form.title}
              onChange={(event) => {
                const title = event.target.value;

                setForm((previous) => ({
                  ...previous,
                  title,
                  slug: generateSlug(title),
                }));
              }}
              placeholder="Enter blog post title"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              URL Slug *
            </label>
            <input
              required
              maxLength={220}
              value={form.slug}
              onChange={(event) =>
                updateField("slug", generateSlug(event.target.value))
              }
              placeholder="blog-post-title"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              value={form.categoryId ?? ""}
              onChange={(event) =>
                updateField("categoryId", event.target.value || null)
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="">No category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Author Name
            </label>
            <input
              value={form.authorName ?? ""}
              onChange={(event) =>
                updateField("authorName", event.target.value)
              }
              maxLength={150}
              placeholder="Enter author name"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Short Description
          </label>
          <textarea
            value={form.excerpt ?? ""}
            onChange={(event) => updateField("excerpt", event.target.value)}
            maxLength={500}
            rows={2}
            placeholder="Write a short summary..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
          <p className="mt-1 text-right text-xs text-gray-400">
            {(form.excerpt ?? "").length}/500
          </p>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Blog Content *
          </label>
          <textarea
            required
            value={form.content}
            onChange={(event) => updateField("content", event.target.value)}
            rows={8}
            placeholder="Write your blog article content here..."
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Cover Image URL
          </label>
          <input
            type="url"
            value={form.coverImageUrl ?? ""}
            onChange={(event) =>
              updateField("coverImageUrl", event.target.value)
            }
            placeholder="https://example.com/image.jpg"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              SEO Title
            </label>
            <input
              maxLength={255}
              value={form.seoTitle ?? ""}
              onChange={(event) => updateField("seoTitle", event.target.value)}
              placeholder="SEO page title"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Sort Order
            </label>
            <input
              type="number"
              min={0}
              value={form.sortOrder}
              onChange={(event) =>
                updateField("sortOrder", Number(event.target.value))
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            SEO Description
          </label>
          <textarea
            value={form.seoDescription ?? ""}
            onChange={(event) =>
              updateField("seoDescription", event.target.value)
            }
            rows={2}
            placeholder="SEO description for search engines"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6 rounded-lg bg-gray-50 p-4">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(event) =>
                updateField("isFeatured", event.target.checked)
              }
              className="h-4 w-4"
            />
            Featured Post
          </label>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Publication Status
            </label>
            <select
              value={form.status}
              onChange={(event) =>
                updateField(
                  "status",
                  event.target.value as BlogPostInput["status"]
                )
              }
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
        </div>

        {message && (
          <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
            {message}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Saving..." : "Create Blog Post"}
          </button>
        </div>
      </form>
    </div>
  );
}