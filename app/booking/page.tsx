import Link from "next/link";
import { ArrowLeft, CalendarCheck, ShieldCheck } from "lucide-react";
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
      <div className="mx-auto max-w-6xl">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-700"><ArrowLeft size={16} /> Back to services</Link>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700"><CalendarCheck size={15} /> Booking request</span>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">Let&apos;s get your rental <span className="text-blue-700">started.</span></h1>
            <p className="mt-5 text-base leading-8 text-slate-600">Share a few details about your requirements. Our team will review your request and get in touch.</p>
            <div className="mt-8 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><ShieldCheck size={20} /></span>
                <div>
                  <h2 className="font-bold text-slate-900">Your request is handled securely</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Submitting this form sends a booking request through the existing Rent.lk booking system. It does not automatically confirm a booking.</p>
                </div>
              </div>
            </div>
            <div className="mt-5 text-sm text-slate-500">
              <span className="font-bold text-slate-700">{services.length}</span> published {services.length === 1 ? "service is" : "services are"} currently available to request.
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_16px_55px_rgba(15,23,42,0.07)] sm:p-8 lg:p-9">
            <div className="mb-7 border-b border-slate-100 pb-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">Booking details</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">Request a booking</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Complete the form below and make sure your contact details are correct.</p>
            </div>
            <BookingForm services={services} />
          </div>
        </div>
      </div>
    </main>
  );
}
