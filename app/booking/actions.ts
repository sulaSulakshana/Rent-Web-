
"use server";

import { z } from "zod";

import { prisma } from "@/lib/prisma/client";
import { createBooking } from "@/lib/prisma/bookings";

const bookingSchema = z
  .object({
    customerName: z.string().trim().min(2).max(150),
    customerPhone: z.string().trim().min(7).max(30),
    customerEmail: z.union([
      z.literal(""),
      z.string().trim().email().max(255),
    ]),
    customerAddress: z.string().trim().max(1000),
    startDateTime: z.string().min(1),
    endDateTime: z.string(),
    message: z.string().trim().max(5000),
    serviceIds: z.array(z.string().uuid()).min(1),
  })
  .superRefine((data, ctx) => {
    const start = new Date(data.startDateTime);

    if (Number.isNaN(start.getTime()) || start <= new Date()) {
      ctx.addIssue({
        code: "custom",
        path: ["startDateTime"],
        message: "Please select a valid future booking date.",
      });
    }

    if (data.endDateTime) {
      const end = new Date(data.endDateTime);

      if (
        Number.isNaN(end.getTime()) ||
        end <= start
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["endDateTime"],
          message: "End date must be after the start date.",
        });
      }
    }
  });

export type BookingActionState = {
  success: boolean;
  message: string;
};

export async function createBookingAction(
  _previousState: BookingActionState,
  formData: FormData
): Promise<BookingActionState> {
  try {
    const rawData = {
      customerName: formData.get("customerName"),
      customerPhone: formData.get("customerPhone"),
      customerEmail: formData.get("customerEmail") ?? "",
      customerAddress: formData.get("customerAddress") ?? "",
      startDateTime: formData.get("startDateTime"),
      endDateTime: formData.get("endDateTime") ?? "",
      message: formData.get("message") ?? "",
      serviceIds: formData.getAll("serviceIds"),
    };

    const validation = bookingSchema.safeParse(rawData);

    if (!validation.success) {
      return {
        success: false,
        message:
          validation.error.issues[0]?.message ||
          "Please check your booking details.",
      };
    }

    const data = validation.data;

    const services = await prisma.service.findMany({
      where: {
        id: {
          in: data.serviceIds,
        },
        status: "PUBLISHED",
      },
      select: {
        id: true,
        name: true,
        priceLabel: true,
      },
    });

    if (services.length !== data.serviceIds.length) {
      return {
        success: false,
        message: "One or more selected services are unavailable.",
      };
    }

    const booking = await createBooking({
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      customerEmail: data.customerEmail || null,
      customerAddress: data.customerAddress || null,
      startDateTime: new Date(data.startDateTime),
      endDateTime: data.endDateTime
        ? new Date(data.endDateTime)
        : null,
      message: data.message || null,
      sourcePage: "/booking",
      items: services.map((service) => ({
        serviceId: service.id,
        serviceName: service.name,
        priceLabel: service.priceLabel,
        quantity: 1,
      })),
    });

    return {
      success: true,
      message: `Booking request ${booking.bookingNumber} submitted successfully.`,
    };
  } catch (error) {
    console.error("Booking submission failed:", error);

    return {
      success: false,
      message: "Unable to submit your booking. Please try again.",
    };
  }
}
