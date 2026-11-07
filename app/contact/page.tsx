
import Link from "next/link";
import ContactForm from "./contact-form";

export const metadata = {
  title: "Contact Us | Rent.lk",
  description: "Contact Rent.lk for rental service inquiries and assistance.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-blue-700 px-6 py-20 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">
          Get in Touch
        </p>

        <h1 className="text-4xl font-bold sm:text-5xl">
          Contact Us
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
          Have a question about our rental services? We are here to help you.
          Contact our team and we will be happy to assist you.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-16 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Let&apos;s Talk
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Tell us what you need. Whether you are looking for a rental
              service or need more information, feel free to contact us.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-semibold text-gray-900">Phone</h3>
            <p className="mt-2 text-sm text-gray-600">
              Contact number will be added soon.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-semibold text-gray-900">Email</h3>
            <p className="mt-2 text-sm text-gray-600">
              Email address will be added soon.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-semibold text-gray-900">Location</h3>
            <p className="mt-2 text-sm text-gray-600">
              Business address will be added soon.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Back to Home
          </Link>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Fill in the form below. Our team will receive your inquiry.
          </p>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
