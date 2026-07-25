import { whoShouldJoin } from "@/lib/data";

export default function WhoShouldJoin() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
      <div className="grid grid-cols-1 gap-10 rounded-3xl bg-blue-600 px-8 py-12 text-white lg:grid-cols-2 lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-100">
            Who Should Join?
          </p>
          <h2 className="mt-2 text-3xl font-bold">Strategic Skill Enhancement</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {whoShouldJoin.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border ${
                  item.included ? "border-white/40 bg-white/10" : "border-white/20"
                }`}
              >
                {item.included ? "✓" : "✕"}
              </span>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-blue-100">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
