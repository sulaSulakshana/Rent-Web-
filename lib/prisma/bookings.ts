
import { prisma } from "@/lib/prisma/client";
import { BookingStatus } from "@/generated/prisma/client";

/**
 * Get all bookings.
 */
export async function getAllBookings() {
  return prisma.booking.findMany({
    include: {
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

/**
 * Get bookings by status.
 */
export async function getBookingsByStatus(status: BookingStatus) {
  return prisma.booking.findMany({
    where: {
      status,
    },
    include: {
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

/**
 * Get a booking by ID.
 */
export async function getBookingById(id: string) {
  return prisma.booking.findUnique({
    where: {
      id,
    },
    include: {
      items: true,
    },
  });
}

/**
 * Get total booking count.
 */
export async function getBookingCount() {
  return prisma.booking.count();
}

/**
 * Get booking counts grouped by status.
 */
export async function getBookingStatusCounts() {
  return prisma.booking.groupBy({
    by: ["status"],
    _count: {
      id: true,
    },
  });
}

type CreateBookingInput = {
  customerName: string;
  customerEmail?: string | null;
  customerPhone: string;
  customerAddress?: string | null;
  startDateTime: Date;
  endDateTime?: Date | null;
  message?: string | null;
  sourcePage?: string | null;
  items: {
    serviceId: string;
    serviceName: string;
    priceLabel?: string | null;
    quantity?: number;
    notes?: string | null;
  }[];
};

/**
 * Create a new booking with multiple services.
 */
export async function createBooking(data: CreateBookingInput) {
  const bookingNumber = `RNT-${Date.now()}`;

  return prisma.booking.create({
    data: {
      bookingNumber,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      customerAddress: data.customerAddress,
      startDateTime: data.startDateTime,
      endDateTime: data.endDateTime,
      message: data.message,
      sourcePage: data.sourcePage,
      items: {
        create: data.items.map((item) => ({
          serviceId: item.serviceId,
          serviceName: item.serviceName,
          priceLabel: item.priceLabel,
          quantity: item.quantity ?? 1,
          notes: item.notes,
        })),
      },
    },
    include: {
      items: true,
    },
  });
}

/**
 * Update booking status and admin notes.
 */


/**
 * Delete a booking.
 */
export async function deleteBooking(id: string) {
  return prisma.booking.delete({
    where: {
      id,
    },
  });
}
/**
 * Update booking status and admin notes.
 */
export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  adminNotes?: string | null
) {
  return prisma.booking.update({
    where: {
      id,
    },
    data: {
      status,
      adminNotes,
    },
    include: {
      items: true,
    },
  });
}