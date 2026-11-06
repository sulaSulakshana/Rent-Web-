import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("Starting Rent.lk database seeding...");

  // 1. Create default website settings
  await prisma.siteSetting.upsert({
    where: {
      id: "main",
    },
    update: {},
    create: {
      id: "main",
      siteName: "Rent.lk",
    },
  });

  console.log("Website settings created.");

  // 2. Default website pages
  const pages = [
    {
      title: "Home",
      slug: "home",
    },
    {
      title: "About",
      slug: "about",
    },
    {
      title: "Services",
      slug: "services",
    },
    {
      title: "Gallery",
      slug: "gallery",
    },
    {
      title: "Portfolio",
      slug: "portfolio",
    },
    {
      title: "Blog",
      slug: "blog",
    },
    {
      title: "Contact",
      slug: "contact",
    },
  ];

  // 3. Insert pages without duplicating existing records
  for (const page of pages) {
    await prisma.page.upsert({
      where: {
        slug: page.slug,
      },
      update: {},
      create: {
        title: page.title,
        slug: page.slug,
        status: "DRAFT",
      },
    });
  }

  console.log("Default website pages created.");

  console.log("Rent.lk database seeding completed successfully!");
}

main()
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });