
import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const supabaseHostname = supabaseUrl
  ? new URL(supabaseUrl).hostname
  : null;

const nextConfig: NextConfig = {
  // Next.js Cache Components
  cacheComponents: true,
  partialPrefetching: true,

  // External Image Configuration
  images: {
    remotePatterns: [
      // Unsplash Images
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },

      // Google Images
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
        pathname: "/**",
      },

      // Facebook CDN Images
      {
        protocol: "https",
        hostname: "scontent.fcmb1-2.fna.fbcdn.net",
        pathname: "/**",
      },

      // OpenAI Images
      {
        protocol: "https",
        hostname: "images.openai.com",
        pathname: "/**",
      },

      // Supabase Storage Images
      ...(supabaseHostname
        ? [
            {
              protocol: "https" as const,
              hostname: supabaseHostname,
              pathname: "/storage/v1/object/public/**",
            },
            {
              protocol: "https" as const,
              hostname: supabaseHostname,
              pathname: "/storage/v1/render/image/public/**",
            },
          ]
        : []),
    ],
  },

  // Tailwind CSS Turbopack Configuration
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
