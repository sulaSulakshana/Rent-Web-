
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma/client";

export async function requireAdmin() {
  // 1. Create Supabase server client
  const supabase = await createClient();

  // 2. Check logged-in user
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // 3. Redirect if not logged in
  if (error || !user) {
    redirect("/admin/login");
  }

  // 4. Check admin record in database
  const admin = await prisma.adminUser.findUnique({
    where: {
      authUserId: user.id,
    },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      isActive: true,
    },
  });

  // 5. Allow only active administrators
  if (!admin || !admin.isActive) {
    redirect("/admin/login?error=not-authorized");
  }

  return {
    user,
    admin,
  };
}
