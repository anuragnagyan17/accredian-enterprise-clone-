import SectionHeading from "./SectionHeading";
import { edgeAspects, trustPoints } from "@/lib/data";

export default function AccredianEdge() {
  return (
    <section id="edge" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        title={
          <>
            The <span className="text-blue-600">Accredian Edge</span>
          </>
        }
        subtitle="Key Aspects of Our Strategic Training"
      />

      <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {edgeAspects.map((item, i) => (
          <li
            key={item.title}
            className="relative rounded-2xl border border-slate-200 bg-white p-6 pt-8 shadow-sm"
          >
            <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
              {i + 1}
            </span>
            <h3 className="font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid grid-cols-1 gap-8 border-t border-slate-100 pt-12 sm:grid-cols-3">
        {trustPoints.map((t) => (
          <div key={t.title} className="text-center">
            <h4 className="font-semibold text-slate-900">{t.title}</h4>
            <p className="mt-2 text-sm text-slate-600">{t.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
