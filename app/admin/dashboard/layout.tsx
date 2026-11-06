import { connection } from "next/server";
import { requireAdmin } from "@/lib/admin/require-admin";
import AdminLayout from "./components/admin-layout";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Render this layout at request time
  await connection();

  // Check logged-in admin
  const { admin } = await requireAdmin();

  return (
    <AdminLayout
      admin={{
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
      }}
    >
      {children}
    </AdminLayout>
  );
}