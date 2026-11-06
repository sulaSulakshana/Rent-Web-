import "dotenv/config";

import { prisma } from "../lib/prisma/client";

import { getSiteSettings } from "../lib/prisma/site-settings";
import { getAllPages, getPageBySlug } from "../lib/prisma/pages";
import { getAllServices } from "../lib/prisma/services";
import { getAllGalleryItems } from "../lib/prisma/gallery";
import { getAllPortfolioProjects } from "../lib/prisma/portfolio";
import { getAllBlogPosts } from "../lib/prisma/blog";
import { getAllTestimonials } from "../lib/prisma/testimonials";
import { getAllFAQs } from "../lib/prisma/faqs";
import { getAllInquiries } from "../lib/prisma/inquiries";
import { getAllMediaAssets } from "../lib/prisma/media-assets";
import { getAllServiceCategories } from "../lib/prisma/service-categories";
import { getAllBlogCategories } from "../lib/prisma/blog-categories";
import { getAllAdminUsers } from "../lib/prisma/admin-users";
import { getAllPageSections } from "../lib/prisma/page-sections";
import { getAllSlugRedirects } from "../lib/prisma/slug-redirects";

async function main() {
  console.log("Starting Rent.lk database query tests...\n");

  const settings = await getSiteSettings();
  console.log("Site Settings:", settings ? "PASS" : "MISSING");

  const pages = await getAllPages();
  console.log("Pages:", pages.length);

  const homePage = await getPageBySlug("home");
  console.log("Home Page:", homePage ? "PASS" : "MISSING");

  console.log("Services:", (await getAllServices()).length);
  console.log("Gallery:", (await getAllGalleryItems()).length);
  console.log("Portfolio:", (await getAllPortfolioProjects()).length);
  console.log("Blog Posts:", (await getAllBlogPosts()).length);
  console.log("Testimonials:", (await getAllTestimonials()).length);
  console.log("FAQs:", (await getAllFAQs()).length);
  console.log("Inquiries:", (await getAllInquiries()).length);
  console.log("Media Assets:", (await getAllMediaAssets()).length);
  console.log("Service Categories:", (await getAllServiceCategories()).length);
  console.log("Blog Categories:", (await getAllBlogCategories()).length);
  console.log("Admin Users:", (await getAllAdminUsers()).length);
  console.log("Page Sections:", (await getAllPageSections()).length);
  console.log("Slug Redirects:", (await getAllSlugRedirects()).length);

  console.log("\nDatabase query tests completed!");
}

main()
  .catch((error) => {
    console.error("Database query test failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });