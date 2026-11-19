
"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";

import {
  createBookingAction,
  type BookingActionState,
} from "./actions";

type BookingService = {
  id: string;
  name: string;
  priceLabel: string | null;
};

type BookingFormProps = {
  services: BookingService[];
};

const initialState: BookingActionState = {
  success: false,
  message: "",
};

export default function BookingForm({
  services,
}: BookingFormProps) {
  const searchParams = useSearchParams();
  const selectedServiceId = searchParams.get("service");

  const [state, formAction, isPending] = useActionState(
    createBookingAction,
    initialState
  );

  const localDateTime = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Customer Information
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Enter your contact details.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Full Name *
          </label>
          <input
            type="text"
            name="customerName"
            required
            minLength={2}
            maxLength={150}
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Phone Number *
          </label>
          <input
            type="tel"
            name="customerPhone"
            required
            minLength={10}
            maxLength={12}
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            name="customerEmail"
            maxLength={255}
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Address
          </label>
          <input
            type="text"
            name="customerAddress"
            maxLength={1000}
            placeholder="Enter your address"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="border-t border-gray-100 pt-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Select Rental Services
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          You can select multiple services. Select at least one.
        </p>
      </div>

      {services.length === 0 ? (
        <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
          No published services are currently available.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <label
              key={service.id}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition ${
                selectedServiceId === service.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
              }`}
            >
              <input
                type="checkbox"
                name="serviceIds"
                value={service.id}
                defaultChecked={selectedServiceId === service.id}
                className="mt-1 h-4 w-4 accent-blue-600"
              />

              <span>
                <span className="block text-sm font-semibold text-gray-900">
                  {service.name}
                </span>

                <span className="mt-1 block text-xs text-gray-500">
                  {service.priceLabel || "Contact us for pricing"}
                </span>

                {selectedServiceId === service.id && (
                  <span className="mt-2 block text-xs font-semibold text-blue-600">
                    Selected Service
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>
      )}

      <div className="border-t border-gray-100 pt-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Booking Schedule
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Start Date & Time *
          </label>
          <input
            type="datetime-local"
            name="startDateTime"
            required
            min={localDateTime}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            End Date & Time
          </label>
          <input
            type="datetime-local"
            name="endDateTime"
            min={localDateTime}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Additional Message
        </label>
        <textarea
          name="message"
          rows={4}
          maxLength={5000}
          placeholder="Tell us more about your booking requirements..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {state.message && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-lg p-4 text-sm ${
            state.success
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="border-t border-gray-100 pt-6">
        <button
          type="submit"
          disabled={isPending || services.length === 0}
          className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Submitting..." : "Submit Booking Request"}
        </button>

        <p className="mt-3 text-center text-xs text-gray-500">
          Your booking will be confirmed only after admin review.
        </p>
      </div>
    </form>
  );
}
