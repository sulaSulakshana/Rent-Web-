"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { updateBlogPostAction } from "./blog-post-actions";
import type { BlogPostInput } from "@/lib/prisma/blog-posts";

type Category = {
  id: string;
  name: string;
};

type BlogPost = {
  id: string;
  categoryId: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImageUrl: string | null;
  authorName: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  sortOrder: number;
  publishedAt: Date | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

type Props = {
  post: BlogPost;
  categories: Category[];
};

export default function BlogPostEditButton({
  post,
  categories,
}: Props) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState<BlogPostInput>({
    categoryId: post.categoryId,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    content: post.content,
    coverImageUrl: post.coverImageUrl ?? "",
    authorName: post.authorName ?? "",
    status: post.status,
    isFeatured: post.isFeatured,
    sortOrder: post.sortOrder,
    publishedAt: post.publishedAt,
    seoTitle: post.seoTitle ?? "",
    seoDescription: post.seoDescription ?? "",
  });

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

    const updatedForm: BlogPostInput = {
      ...form,
      publishedAt:
        form.status === "PUBLISHED"
          ? form.publishedAt ?? new Date()
          : null,
    };

    try {
      const result = await updateBlogPostAction(post.id, updatedForm);

      setMessage(result.message);

      if (result.success) {
        router.refresh();
        setIsOpen(false);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMessage("");
          setIsOpen(true);
        }}
        className="rounded-lg border border-blue-200 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50"
      >
        Edit
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Edit Blog Post
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update your article information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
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
                    maxLength={150}
                    value={form.authorName ?? ""}
                    onChange={(event) =>
                      updateField("authorName", event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Short Description
                </label>
                <textarea
                  maxLength={500}
                  rows={2}
                  value={form.excerpt ?? ""}
                  onChange={(event) =>
                    updateField("excerpt", event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Blog Content *
                </label>
                <textarea
                  required
                  rows={8}
                  value={form.content}
                  onChange={(event) =>
                    updateField("content", event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm"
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
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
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
                    onChange={(event) =>
                      updateField("seoTitle", event.target.value)
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  SEO Description
                </label>
                <textarea
                  rows={2}
                  value={form.seoDescription ?? ""}
                  onChange={(event) =>
                    updateField("seoDescription", event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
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
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {message}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={isLoading}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isLoading ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}