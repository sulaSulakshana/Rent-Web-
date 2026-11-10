
import { connection } from "next/server";
import { requireAdmin } from "@/lib/admin/require-admin";
import { getSiteSettings } from "@/lib/prisma/site-settings";
import SettingsForm from "./settings-form";

export const instant = false;

export default async function SettingsPage() {
  await connection();
  await requireAdmin();

  const settings = await getSiteSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Website Settings
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your Rent.lk website information, contact details,
          social media links and SEO settings.
        </p>
      </div>

      <SettingsForm settings={settings} />
    </div>
  );
}
