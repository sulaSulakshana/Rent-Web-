"use client";

import {
  createContext,
  Suspense,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

type SiteTheme = "dark" | "light";

type SiteThemeContextValue = {
  theme: SiteTheme;
  toggleTheme: () => void;
};

const SiteThemeContext = createContext<SiteThemeContextValue | null>(null);

function subscribeToThemeChanges(onChange: () => void) {
  window.addEventListener("rentlk-theme-change", onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener("rentlk-theme-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function subscribeToHydration() {
  return () => {};
}

function getClientHydrationSnapshot() {
  return true;
}

function getServerHydrationSnapshot() {
  return false;
}

function getThemeSnapshot(): SiteTheme {
  // Public website uses a consistent light theme.
  return "light";
}

function getServerThemeSnapshot(): SiteTheme {
  return "light";
}

export function useSiteTheme() {
  const context = useContext(SiteThemeContext);

  if (!context) {
    throw new Error("useSiteTheme must be used within SiteThemeProvider.");
  }

  return context;
}

function SiteThemeContent({
  children,
  theme,
}: {
  children: ReactNode;
  theme: SiteTheme;
}) {
  const pathname = usePathname();
  return pathname === "/admin" || pathname.startsWith("/admin/") ? (
    children
  ) : (
    <div
      className="contents"
      data-site-theme={theme}
      suppressHydrationWarning
    >
      {children}
    </div>
  );
}

export default function SiteThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const savedTheme = useSyncExternalStore(
    subscribeToThemeChanges,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot
  );
  const theme = hasHydrated ? savedTheme : "light";

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("rentlk-site-theme", nextTheme);
    window.dispatchEvent(new Event("rentlk-theme-change"));
  };

  return (
    <SiteThemeContext.Provider value={{ theme, toggleTheme }}>
      <Suspense
        fallback={
          <div
            className="contents"
            data-site-theme={theme}
            suppressHydrationWarning
          >
            {children}
          </div>
        }
      >
        <SiteThemeContent theme={theme}>{children}</SiteThemeContent>
      </Suspense>
    </SiteThemeContext.Provider>
  );
}
