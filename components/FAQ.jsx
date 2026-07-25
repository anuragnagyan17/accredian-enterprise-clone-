"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { faqCategories } from "@/lib/data";

export default function FAQ() {
  const categories = Object.keys(faqCategories);
  const [active, setActive] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faqs" className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
      <SectionHeading
        title={
          <>
            Frequently Asked <span className="text-blue-600">Questions</span>
          </>
        }
      />

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
        <div className="flex gap-3 overflow-x-auto md:flex-col md:overflow-visible">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActive(cat);
                setOpenIndex(0);
              }}
              className={`whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {faqCategories[active].map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className="rounded-xl border border-slate-200 bg-white">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-slate-800">{item.q}</span>
                  <span
                    className={`shrink-0 text-blue-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  >
                    ⌄
                  </span>
                </button>
                {isOpen && (
                  <p className="border-t border-slate-100 px-5 py-4 text-sm text-slate-600">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 text-center">
        <a
          href="#enquire"
          className="inline-block rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Enquire Now
        </a>
      </div>
    </section>
  );
}
