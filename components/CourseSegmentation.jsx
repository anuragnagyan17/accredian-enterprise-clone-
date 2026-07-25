import SectionHeading from "./SectionHeading";
import { courseSegments } from "@/lib/data";

export default function CourseSegmentation() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        title={
          <>
            Tailored <span className="text-blue-600">Course Segmentation</span>
          </>
        }
        subtitle="Explore custom-fit courses designed to address every professional focus"
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {courseSegments.map((c) => (
          <div
            key={c.title}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.title}
              className="h-40 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
