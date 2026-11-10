
import Link from "next/link";
import ContactForm from "./contact-form";
import { getSiteSettings } from "@/lib/prisma/site-settings";

export const metadata = {
  title: "Contact Us | Rent.lk",
  description: "Contact Rent.lk for rental service inquiries and assistance.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
            Get in Touch
          </p>

          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Have a question about our rental services? Our team is ready
            to help you find the right solution.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Contact Information
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Let&apos;s Talk
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Tell us what you need. Whether you are looking for a rental
              service or need more information, feel free to contact us.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    📞
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Phone</h3>
                    {settings?.contactPhone ? (
                      <a
                        href={`tel:${settings.contactPhone}`}
                        className="mt-1 block text-sm text-blue-700 hover:underline"
                      >
                        {settings.contactPhone}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-slate-500">
                        Contact number will be added soon.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    ✉️
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Email</h3>
                    {settings?.contactEmail ? (
                      <a
                        href={`mailto:${settings.contactEmail}`}
                        className="mt-1 block break-all text-sm text-blue-700 hover:underline"
                      >
                        {settings.contactEmail}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-slate-500">
                        Email address will be added soon.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Location</h3>
                    {settings?.address ? (
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {settings.address}
                      </p>
                    ) : (
                      <p className="mt-1 text-sm text-slate-500">
                        Business address will be added soon.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {settings?.whatsappNumber && (
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                <span>💬</span>
                Chat with Us on WhatsApp
              </a>
            )}

            <div className="mt-5">
              <Link
                href="/"
                className="inline-flex rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                ← Back to Home
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
            <div className="mb-7">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                Send an Inquiry
              </p>

              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                Send Us a Message
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Fill in the form below. Our team will receive your inquiry
                and get back to you.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {settings?.mapEmbedUrl && (
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                Our Location
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Find Us on Map
              </h2>

              <p className="mt-3 text-slate-600">
                Find our business location on Google Maps.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <iframe
                src={settings.mapEmbedUrl}
                title="Rent.lk Business Location"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
