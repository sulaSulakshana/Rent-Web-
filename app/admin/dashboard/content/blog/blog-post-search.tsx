"use client";

import { useMemo, useState } from "react";

import BlogPostEditButton from "./blog-post-edit-button";
import BlogPostDeleteButton from "./blog-post-delete-button";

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
  createdAt: Date;
};

type Props = {
  posts: BlogPost[];
  categories: Category[];
};

export default function BlogPostSearch({
  posts,
  categories,
}: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [categoryId, setCategoryId] = useState("ALL");
  const [featured, setFeatured] = useState("ALL");

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        post.title.toLowerCase().includes(searchValue) ||
        post.slug.toLowerCase().includes(searchValue) ||
        (post.excerpt ?? "").toLowerCase().includes(searchValue) ||
        post.content.toLowerCase().includes(searchValue) ||
        (post.authorName ?? "").toLowerCase().includes(searchValue);

      const matchesStatus =
        status === "ALL" || post.status === status;

      const matchesCategory =
        categoryId === "ALL" || post.categoryId === categoryId;

      const matchesFeatured =
        featured === "ALL" ||
        (featured === "YES" && post.isFeatured) ||
        (featured === "NO" && !post.isFeatured);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesFeatured
      );
    });
  }, [posts, search, status, categoryId, featured]);

  function clearFilters() {
    setSearch("");
    setStatus("ALL");
    setCategoryId("ALL");
    setFeatured("ALL");
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search title, content, author..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="ALL">All Statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>

        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="ALL">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={featured}
          onChange={(event) => setFeatured(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="ALL">All Featured</option>
          <option value="YES">Featured Only</option>
          <option value="NO">Not Featured</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredPosts.length}
          </span>{" "}
          of {posts.length} posts
        </p>

        <button
          type="button"
          onClick={clearFilters}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          Clear Filters
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        {filteredPosts.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            No blog posts match your search or filters.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Author</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Featured</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {post.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      /{post.slug}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {categories.find(
                      (category) => category.id === post.categoryId
                    )?.name ?? "No category"}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {post.authorName ?? "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                      {post.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {post.isFeatured ? "Yes" : "No"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap justify-end gap-2">
                      <BlogPostEditButton
                        post={post}
                        categories={categories}
                      />

                      <BlogPostDeleteButton
                        postId={post.id}
                        postTitle={post.title}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}