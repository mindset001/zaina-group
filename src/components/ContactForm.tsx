"use client";

import { useState, type FormEvent } from "react";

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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-navy-900"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-sm border border-navy-900/20 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-gold-500"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-navy-900"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-sm border border-navy-900/20 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-gold-500"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-navy-900"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Business Inquiry"
          className="mt-2 w-full rounded-sm border border-navy-900/20 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-gold-500"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-navy-900"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-2 w-full rounded-sm border border-navy-900/20 px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-gold-500"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-sm bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 sm:w-auto"
      >
        Send Message
      </button>

      {submitted && (
        <p className="text-sm text-gold-600">
          Your email client should now open with your message pre-filled. If
          it doesn&rsquo;t, email us directly at{" "}
          <a href="mailto:info@zainagroupng.com" className="underline">
            info@zainagroupng.com
          </a>
          .
        </p>
      )}
    </form>
  );
}
