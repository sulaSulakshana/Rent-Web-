import { getAllServices } from "@/lib/prisma/services";
import BookingForm from "./booking-form";

export const instant = false;

export default async function BookingPage() {
  // Keep the existing services query and published-only booking rule unchanged.
  const allServices = await getAllServices();
  const services = allServices.filter(
    (service) => service.status === "PUBLISHED"
  );

  return (
    <main className="min-h-screen bg-slate-50 px-5 pb-16 pt-32 text-slate-900 sm:px-8 sm:pb-20">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_16px_55px_rgba(15,23,42,0.07)] sm:p-8 lg:p-9">
          <div className="mb-7 border-b border-slate-100 pb-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">Booking details</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">Request a booking</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Complete the form below and make sure your contact details are correct.</p>
          </div>
          <BookingForm services={services} />
        </div>
      </div>
    </main>
  );
}
