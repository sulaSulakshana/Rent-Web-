
"use client";

import { useActionState } from "react";
import {
  saveSiteSettings,
  type SettingsActionState,
} from "./actions";

type SettingsFormProps = {
  settings: {
    siteName: string;
    tagline: string | null;
    logoUrl: string | null;
    faviconUrl: string | null;
    contactEmail: string | null;
    contactPhone: string | null;
    whatsappNumber: string | null;
    address: string | null;
    facebookUrl: string | null;
    instagramUrl: string | null;
    youtubeUrl: string | null;
    linkedinUrl: string | null;
    mapEmbedUrl: string | null;
    seoTitle: string | null;
    seoDescription: string | null;
  } | null;
};

const initialState: SettingsActionState = {
  success: false,
  message: "",
};

export default function SettingsForm({ settings }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveSiteSettings,
    initialState
  );

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  return (
    <form action={formAction} className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          General Information
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Website Name *</label>
            <input
              name="siteName"
              defaultValue={settings?.siteName || "Rent.lk"}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Tagline</label>
            <input
              name="tagline"
              defaultValue={settings?.tagline || ""}
              className={inputClass}
              placeholder="Your rental service partner"
            />
          </div>

          <div>
            <label className={labelClass}>Logo URL</label>
            <input
              name="logoUrl"
              defaultValue={settings?.logoUrl || ""}
              className={inputClass}
              placeholder="https://example.com/logo.png"
            />
          </div>

          <div>
            <label className={labelClass}>Favicon URL</label>
            <input
              name="faviconUrl"
              defaultValue={settings?.faviconUrl || ""}
              className={inputClass}
              placeholder="https://example.com/favicon.ico"
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Contact Information
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              defaultValue={settings?.contactEmail || ""}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Contact Phone</label>
            <input
              name="contactPhone"
              defaultValue={settings?.contactPhone || ""}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>WhatsApp Number</label>
            <input
              name="whatsappNumber"
              defaultValue={settings?.whatsappNumber || ""}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Address</label>
            <textarea
              name="address"
              defaultValue={settings?.address || ""}
              rows={3}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Social Media & Location
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Facebook URL</label>
            <input
              name="facebookUrl"
              defaultValue={settings?.facebookUrl || ""}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Instagram URL</label>
            <input
              name="instagramUrl"
              defaultValue={settings?.instagramUrl || ""}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>YouTube URL</label>
            <input
              name="youtubeUrl"
              defaultValue={settings?.youtubeUrl || ""}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input
              name="linkedinUrl"
              defaultValue={settings?.linkedinUrl || ""}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Google Maps Embed URL</label>
            <textarea
              name="mapEmbedUrl"
              defaultValue={settings?.mapEmbedUrl || ""}
              rows={3}
              className={inputClass}
            />
            <p className="mt-2 text-sm text-slate-500">
              Paste a Google Maps embed or share URL. If it is not embeddable,
              the map will use the business address instead.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          SEO Settings
        </h2>

        <div className="mt-5 space-y-5">
          <div>
            <label className={labelClass}>SEO Title</label>
            <input
              name="seoTitle"
              defaultValue={settings?.seoTitle || ""}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>SEO Description</label>
            <textarea
              name="seoDescription"
              defaultValue={settings?.seoDescription || ""}
              rows={4}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {state.message && (
        <div
          className={`rounded-lg p-4 text-sm ${
            state.success
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Save Website Settings"}
        </button>
      </div>
    </form>
  );
}
