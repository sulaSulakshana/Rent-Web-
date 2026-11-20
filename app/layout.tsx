
import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/website/navbar";
import Footer from "@/components/website/footer";
import ConditionalFooter from "@/components/website/conditional-footer";
import SiteThemeProvider from "@/components/website/site-theme-provider";
import { getSiteSettings } from "@/lib/prisma/site-settings";
import "./globals.css";

export const instant = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  "use cache";

  const settings = await getSiteSettings();

  const title =
    settings?.seoTitle || settings?.siteName || "Rent.lk";

  const description =
    settings?.seoDescription ||
    settings?.tagline ||
    "Rent.lk - All Rental Services";

  return {
    applicationName: settings?.siteName || "Rent.lk",

    title,

    description,

    icons: settings?.faviconUrl
      ? { icon: settings.faviconUrl }
      : undefined,

    openGraph: {
      type: "website",
      locale: "en_LK",
      siteName: settings?.siteName || "Rent.lk",
      title,
      description,
    },

    twitter: {
      card: "summary",
      title,
      description,
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <TooltipProvider>
          <SiteThemeProvider>
            <Suspense fallback={null}>
              <Navbar
                siteName={settings?.siteName || "Rent.lk"}
                logoUrl={settings?.logoUrl || null}
              />
            </Suspense>

            {children}

            <Suspense fallback={null}>
              <ConditionalFooter>
                <Footer />
              </ConditionalFooter>
            </Suspense>
          </SiteThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
