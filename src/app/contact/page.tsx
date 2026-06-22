import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Zaina Group Limited",
  description:
    "Get in touch with Zaina Group Limited for business inquiries, partnerships, or further information.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Contact Us
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Let&rsquo;s build a sustainable future together.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70">
            For business inquiries, partnerships, or further information,
            reach out to us today.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-600">
                Head Office
              </h2>
              <p className="mt-2 text-base leading-7 text-slate-700">
                No. 8, Kinshasha Street, Wuse 6, Abuja, Nigeria
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-600">
                Email
              </h2>
              <a
                href="mailto:info@zainagroupng.com"
                className="mt-2 block text-base leading-7 text-slate-700 hover:text-navy-900"
              >
                info@zainagroupng.com
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-600">
                Business Hours
              </h2>
              <p className="mt-2 text-base leading-7 text-slate-700">
                Monday &ndash; Friday: 8:00 AM &ndash; 5:00 PM
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-sm border border-navy-900/10 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy-900">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Fill out the form below and we&rsquo;ll get back to you as
                soon as possible.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
