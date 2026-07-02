import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import RevealCard from "@/components/RevealCard";
import Magnetic from "@/components/Magnetic";

export const metadata: Metadata = {
  title: "Contact Us | Zaina Group Limited",
  description:
    "Get in touch with Zaina Group Limited for business inquiries, partnerships, or further information.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-blue-950 text-white">
        <p
          aria-hidden
          className="pointer-events-none absolute -top-10 left-1/2 w-full -translate-x-1/2 select-none text-center text-[24vw] font-bold leading-none tracking-tight text-white/[0.04] sm:text-[16vw]"
        >
          TALK
        </p>
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-36">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
              Contact Us
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Let&rsquo;s build a sustainable future together.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">
              For business inquiries, partnerships, or further information,
              reach out to us today.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <RevealCard
            index={0}
            className="rounded-md bg-blue-900 p-8 text-white lg:col-span-1"
          >
            <div className="space-y-7">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Head Office
                </h2>
                <p className="mt-2 text-base leading-7 text-white/80">
                  No. 8, Kinshasha Street, Wuse 6, Abuja, Nigeria
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Email
                </h2>
                <Magnetic className="mt-2 block">
                  <a
                    href="mailto:info@zainagroupng.com"
                    className="block text-base leading-7 text-white/80 hover:text-orange-300"
                  >
                    info@zainagroupng.com
                  </a>
                </Magnetic>
              </div>
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Business Hours
                </h2>
                <p className="mt-2 text-base leading-7 text-white/80">
                  Monday &ndash; Friday: 8:00 AM &ndash; 5:00 PM
                </p>
              </div>
            </div>
          </RevealCard>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-md border border-blue-900/10 bg-white p-8 shadow-sm lg:p-12">
              <h2 className="text-2xl font-bold tracking-tight text-blue-900">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Fill out the form below and we&rsquo;ll get back to you as
                soon as possible.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
