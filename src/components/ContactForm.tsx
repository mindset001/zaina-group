"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingInput, FloatingTextarea } from "@/components/FloatingField";
import Magnetic from "@/components/Magnetic";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "Business Inquiry");
    const message = String(data.get("message") ?? "");

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:info@zainagroupng.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <FloatingInput id="name" name="name" type="text" label="Full Name" required />
        <FloatingInput id="email" name="email" type="email" label="Email Address" required />
      </div>

      <FloatingInput id="subject" name="subject" type="text" label="Subject" />

      <FloatingTextarea id="message" name="message" label="Message" rows={5} required />

      <div className="flex items-center gap-5">
        <Magnetic>
          <button
            type="submit"
            className="block rounded-sm bg-blue-900 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-blue-800"
          >
            Send Message
          </button>
        </Magnetic>

        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500"
            >
              <motion.svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 text-blue-950"
              >
                <motion.path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                />
              </motion.svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-sm text-slate-600"
          >
            Your email client should now open with your message pre-filled.
            If it doesn&rsquo;t, email us directly at{" "}
            <a href="mailto:info@zainagroupng.com" className="underline">
              info@zainagroupng.com
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
