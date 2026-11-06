
import { getAllServices } from "@/lib/prisma/services";

import BookingForm from "./booking-form";

export const instant = false;

export default async function BookingPage() {
  const allServices = await getAllServices();

  // Only published services can be booked.
  const services = allServices.filter(
    (service) => service.status === "PUBLISHED"
  );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Rent.lk
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Request a Booking
          </h1>

          <p className="mt-3 text-gray-600">
            Complete the form below to request your rental service.
          </p>
        </div>

        <BookingForm services={services} />
      </div>
    </main>
  );
}
