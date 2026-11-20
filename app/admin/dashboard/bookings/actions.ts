
"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/require-admin";
import { updateBookingStatus } from "@/lib/prisma/bookings";
import { BookingStatus } from "@/generated/prisma/client";

const allowedTransitions: Record<BookingStatus, BookingStatus[]> = {
  PENDING: ["CONFIRMED", "REJECTED", "CANCELLED"],
  CONFIRMED: ["COMPLETED", "CANCELLED"],
  REJECTED: [],
  CANCELLED: [],
  COMPLETED: [],
};

type UpdateBookingInput = {
  id: string;
  status: BookingStatus;
  adminNotes: string;
};

export async function updateBookingStatusAction(
  data: UpdateBookingInput
) {
  await requireAdmin();

  if (!data.id) {
    throw new Error("Booking ID is required.");
  }

  const validStatuses: BookingStatus[] = [
    "PENDING",
    "CONFIRMED",
    "REJECTED",
    "CANCELLED",
    "COMPLETED",
  ];

  if (!validStatuses.includes(data.status)) {
    throw new Error("Invalid booking status.");
  }

  const adminNotes = data.adminNotes.trim();

  if (adminNotes.length > 5000) {
    throw new Error("Admin notes cannot exceed 5000 characters.");
  }

  const existingBooking = await import("@/lib/prisma/bookings").then(
    ({ getBookingById }) => getBookingById(data.id)
  );

  if (!existingBooking) {
    throw new Error("Booking not found.");
  }

  if (!allowedTransitions[existingBooking.status].includes(data.status)) {
    throw new Error(
      `Cannot change booking status from ${existingBooking.status} to ${data.status}.`
    );
  }


  

  await updateBookingStatus(
    data.id,
    data.status,
    adminNotes || null
  );

  revalidatePath("/admin/dashboard/bookings");
  revalidatePath(`/admin/dashboard/bookings/${data.id}`);

  return {
    success: true,
    message: "Booking updated successfully.",
  };
}
