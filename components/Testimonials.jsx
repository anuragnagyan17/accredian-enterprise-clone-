"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section id="testimonials" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              Testimonials from <span className="text-blue-600">Our Partners</span>
            </>
          }
          subtitle="What our clients are saying"
        />

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold text-blue-600">{t.company}</p>
          <p className="mt-4 text-lg text-slate-700">&ldquo;{t.quote}&rdquo;</p>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.company}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial from ${item.company}`}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                i === index ? "bg-blue-600" : "bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
