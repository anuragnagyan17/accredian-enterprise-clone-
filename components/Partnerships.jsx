import SectionHeading from "./SectionHeading";
import { partners } from "@/lib/data";

export default function Partnerships() {
  return (
    <section id="clients" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              Our Proven <span className="text-blue-600">Partnerships</span>
            </>
          }
          subtitle="Successful Collaborations With the Industry's Best"
        />

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((name) => (
            <div
              key={name}
              className="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-500"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
