import SectionHeading from "./SectionHeading";
import { catFramework, deliverySteps } from "@/lib/data";

export default function CATFramework() {
  return (
    <section id="cat" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              The <span className="text-blue-600">CAT Framework</span>
            </>
          }
          subtitle="Our Proven Approach to Learning Excellence"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {catFramework.map((c) => (
            <div key={c.step} className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
                <i className={c.icon}></i>
              </span>
              <h3 className="text-lg font-semibold text-blue-600">{c.step}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>

        <div id="how-it-works" className="mt-20">
          <SectionHeading
            title={
              <>
                How We <span className="text-blue-600">Deliver Results</span> That Matter?
              </>
            }
            subtitle="A Structured Three-Step Approach to Skill Development"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {deliverySteps.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl border-l-4 border-blue-600 bg-white p-6 shadow-sm text-center"
              >
                <span className="absolute -top-3 -left-3 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold text-blue-600">
                  {i + 1}
                </span>
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
                  <i className={step.icon}></i>
                </span>
                <h4 className="font-semibold text-slate-900">{step.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
