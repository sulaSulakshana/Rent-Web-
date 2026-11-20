
"use client";

import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

type SiteTheme = "dark" | "light";

type SiteThemeContextValue = {
  theme: SiteTheme;
  toggleTheme: () => void;
};

const SiteThemeContext = createContext<SiteThemeContextValue | null>(null);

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

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return children;
  }

  return (
    <div
      className="contents"
      data-site-theme={theme}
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
  const [theme, setTheme] = useState<SiteTheme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rentlk-site-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }

    const syncTheme = () => {
      const currentTheme =
        window.localStorage.getItem("rentlk-site-theme");

      setTheme(currentTheme === "dark" ? "dark" : "light");
    };

    window.addEventListener("storage", syncTheme);
    window.addEventListener("rentlk-theme-change", syncTheme);

    return () => {
      window.removeEventListener("storage", syncTheme);
      window.removeEventListener("rentlk-theme-change", syncTheme);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme: SiteTheme =
      theme === "dark" ? "light" : "dark";

    window.localStorage.setItem("rentlk-site-theme", nextTheme);
    setTheme(nextTheme);
    window.dispatchEvent(new Event("rentlk-theme-change"));
  };

  return (
    <SiteThemeContext.Provider value={{ theme, toggleTheme }}>
      <Suspense
        fallback={
          <div className="contents" data-site-theme={theme}>
            {children}
          </div>
        }
      >
        <SiteThemeContent theme={theme}>
          {children}
        </SiteThemeContent>
      </Suspense>
    </SiteThemeContext.Provider>
  );
}
