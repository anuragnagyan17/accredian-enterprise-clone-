"use client";

import { useState } from "react";

export default function LeadCaptureForm() {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="enquire" className="mx-auto max-w-3xl px-6 pb-20 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">Talk to an Advisor</h2>
        <p className="mt-2 text-sm text-slate-600">
          Share a few details and our team will get back to you with a tailored training plan.
        </p>

        {status === "success" ? (
          <div className="mt-6 rounded-xl bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
            Thanks — your enquiry has been received. We&apos;ll be in touch shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              name="name"
              placeholder="Full name"
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Work email"
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <input
              name="company"
              placeholder="Company"
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:col-span-2"
            />
            <textarea
              name="message"
              placeholder="What are you looking to train your team on?"
              rows={3}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:col-span-2"
            />

            {status === "error" && (
              <p className="text-sm font-medium text-red-600 sm:col-span-2">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 sm:col-span-2"
            >
              {status === "loading" ? "Sending..." : "Enquire Now"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
