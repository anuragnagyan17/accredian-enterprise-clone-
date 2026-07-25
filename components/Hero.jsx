const checks = ["Tailored Solutions", "Industry Insights", "Expert Guidance"];

export default function Hero() {
  return (
    <section id="home" className="bg-blue-50/60">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Next-Gen <span className="text-blue-600">Expertise</span>
            <br />
            For Your <span className="text-blue-600">Enterprise</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-slate-600">
            Cultivate high-performance teams through expert learning.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>

          <a
            href="#enquire"
            className="mt-8 inline-block rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Enquire Now
          </a>
        </div>

        <div className="relative mx-auto flex h-72 w-full max-w-md items-end justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-400 shadow-xl sm:h-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/046/464/361/small/confident-businessman-holding-laptop-on-transparent-background-png.png"
            alt="Accredian Enterprise"
            className="h-full w-full object-contain pt-6 px-6"
          />
        </div>
      </div>
    </section>
  );
}
