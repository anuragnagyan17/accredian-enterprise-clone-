import SectionHeading from "./SectionHeading";
import { domains } from "@/lib/data";

export default function DomainExpertise() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              Our <span className="text-blue-600">Domain Expertise</span>
            </>
          }
          subtitle="Specialized Programs Designed to Fuel Innovation"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d) => (
            <div
              key={d.name}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <i className={d.icon}></i>
              </span>
              <span className="text-sm font-medium text-slate-800">{d.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
