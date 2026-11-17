
"use client";

import { useActionState, useEffect, useRef } from "react";

import {
  submitContactInquiry,
  type ContactFormState,
} from "./actions";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactInquiry,
    initialState
  );

  const handledWhatsAppUrl = useRef<string | null>(null);

  useEffect(() => {
    if (
      state.success &&
      state.whatsappUrl &&
      handledWhatsAppUrl.current !== state.whatsappUrl
    ) {
      handledWhatsAppUrl.current = state.whatsappUrl;
      window.location.assign(state.whatsappUrl);
    }
  }, [state.success, state.whatsappUrl]);

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={150}
          placeholder="Enter your full name"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
        {state.errors?.name?.map((error) => (
          <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
        ))}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          maxLength={255}
          placeholder="example@email.com"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
        {state.errors?.email?.map((error) => (
          <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
        ))}
        <p className="mt-1 text-xs text-slate-500">
          Provide an email address or phone number.
        </p>
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          maxLength={30}
          placeholder="Enter your phone number"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
        {state.errors?.phone?.map((error) => (
          <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
        ))}
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          maxLength={200}
          placeholder="What is your inquiry about?"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-700">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Write your message here..."
          className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
        {state.errors?.message?.map((error) => (
          <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
        ))}
      </div>

      {state.message && (
        <div
          role="alert"
          className={`rounded-lg p-4 text-sm ${
            state.success
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.25)] transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
