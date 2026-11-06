import { Suspense } from "react";
import { connection } from "next/server";

import { requireAdmin } from "@/lib/admin/require-admin";
import { getAllBlogPosts } from "@/lib/prisma/blog-posts";
import { getActiveBlogCategories } from "@/lib/prisma/blog-categories";

import BlogPostForm from "../blog-post-form";
import BlogPostSearch from "../blog-post-search";

export default function BlogPostsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-gray-500">
          Loading Blog Posts...
        </div>
      }
    >
      <BlogPostsContent />
    </Suspense>
  );
}

async function BlogPostsContent() {
  await connection();
  await requireAdmin();

  const [posts, categories] = await Promise.all([
    getAllBlogPosts(),
    getActiveBlogCategories(),
  ]);

  const totalPosts = posts.length;
  const publishedPosts = posts.filter(
    (post) => post.status === "PUBLISHED"
  ).length;
  const draftPosts = posts.filter(
    (post) => post.status === "DRAFT"
  ).length;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Blog Posts Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Create and manage Rent.lk blog articles and news.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Posts</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {totalPosts}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Published Posts</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {publishedPosts}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Draft Posts</p>
          <p className="mt-2 text-2xl font-bold text-gray-600">
            {draftPosts}
          </p>
        </div>
      </div>

      <BlogPostForm categories={categories} />

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            All Blog Posts
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Search, filter, edit and delete blog articles.
          </p>
        </div>

        <div className="p-5">
          <BlogPostSearch
            posts={posts}
            categories={categories}
          />
        </div>
      </div>
    </div>
  );
}