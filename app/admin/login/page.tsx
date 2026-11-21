
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setIsLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-6 font-sans sm:px-6"
      style={{
        backgroundImage: "url('/images/login.webp')",
      }}
    >
      {/* Popup Animation */}
      <style>{`
        @keyframes loginPopup {
          0% {
            opacity: 0;
            transform: translateY(25px) scale(0.92);
            filter: blur(8px);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .login-popup {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-slate-950/15" />

      {/* Background Glow */}
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-500/15 blur-[110px]" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-cyan-400/15 blur-[110px]" />

      {/* Compact Glass Login Popup */}
      <section
        className="login-popup relative z-10 grid w-full max-w-[720px] overflow-hidden rounded-[22px] border border-white/40 bg-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.25)] backdrop-blur-[12px] md:grid-cols-[0.85fr_1.15fr]"
        style={{
          animation:
            "loginPopup 700ms cubic-bezier(0.16, 1, 0.3, 1) both",
        }}
      >
        {/* LEFT SIDE */}
        <div className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 bg-blue-800/45 p-6 text-white backdrop-blur-md sm:p-7 md:border-b-0 md:border-r md:border-white/20">

          {/* Decorative Glow */}
          <div className="absolute -right-16 top-10 h-40 w-40 rounded-full bg-blue-400/20 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Rent<span className="text-green-400">.lk</span>
            </h2>

            <p className="mt-1 text-[11px] font-medium tracking-wide text-blue-100">
              Rental Services Management
            </p>
          </div>

          {/* Main Text */}
          <div className="relative z-10 my-8 md:my-12">
            <div className="mb-4 h-1 w-10 rounded-full bg-green-400" />

            <h1 className="text-[27px] font-extrabold leading-[1.2] tracking-tight sm:text-3xl">
              Manage Your
              <br />
              <span className="text-green-400">Rental</span> Business
            </h1>

            <p className="mt-4 max-w-[240px] text-xs font-medium leading-6 text-white/85">
              Manage your website content, services, gallery,
              bookings and customer inquiries from one place.
            </p>
          </div>

          {/* Footer */}
          <p className="relative z-10 text-[10px] font-medium text-white/70">
            © 2026 Rent.lk. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center bg-white/45 p-6 backdrop-blur-xl sm:p-8">

          {/* Mobile Logo */}
          <div className="mb-6 md:hidden">
            <h2 className="text-2xl font-extrabold tracking-tight text-blue-700">
              Rent<span className="text-green-500">.lk</span>
            </h2>
          </div>

          {/* Heading */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-blue-600">
              Welcome Back
            </p>

            <h1 className="mt-2 text-[27px] font-extrabold tracking-tight text-slate-900">
              Admin Sign In
            </h1>

            <p className="mt-2 text-xs font-medium leading-5 text-slate-600">
              Sign in to access your Rent.lk administration panel.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="mt-6 space-y-4">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-xs font-bold tracking-wide text-slate-800"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-xl border border-white/70 bg-white/55 px-4 py-3 text-[13px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:bg-white/70 focus:border-blue-500 focus:bg-white/80 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="text-xs font-bold tracking-wide text-slate-800"
              >
                Password
              </label>

              <div className="relative mt-2">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-white/70 bg-white/55 px-4 py-3 pr-12 text-[13px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:bg-white/70 focus:border-blue-500 focus:bg-white/80 focus:ring-4 focus:ring-blue-500/10"
                />

                {/* Show / Hide Password */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.8} />
                  ) : (
                    <Eye size={18} strokeWidth={1.8} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs font-medium text-red-600"
              >
                {errorMessage}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-[13px] font-bold tracking-wide text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Signing In..." : "Sign In"}

              {!isLoading && (
                <span className="text-base transition-transform group-hover:translate-x-1">
                  →
                </span>
              )}
            </button>
          </form>

          {/* Security Footer */}
          <div className="mt-6 border-t border-white/50 pt-4">
            <p className="text-center text-[10px] font-medium tracking-wide text-slate-600">
              Secure access for authorized administrators only.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
