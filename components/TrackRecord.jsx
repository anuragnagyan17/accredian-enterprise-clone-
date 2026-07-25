import SectionHeading from "./SectionHeading";
import { stats } from "@/lib/data";

export default function TrackRecord() {
  return (
    <section id="stats" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        title={
          <>
            Our <span className="text-blue-600">Track Record</span>
          </>
        }
        subtitle="The Numbers Behind Our Success"
      />

      <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-3 px-6 py-6 text-center">
            <span className="rounded-full bg-blue-50 px-5 py-2 text-2xl font-bold text-blue-600">
              {s.value}
            </span>
            <p className="max-w-[220px] text-sm text-slate-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
