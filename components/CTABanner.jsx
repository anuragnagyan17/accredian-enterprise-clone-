export default function CTABanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-blue-600 px-8 py-8 text-white sm:flex-row">
        <div>
          <h3 className="text-lg font-semibold">Want to Learn More About Our Training Solutions?</h3>
          <p className="mt-1 text-sm text-blue-100">Get expert guidance for your team&apos;s success!</p>
        </div>
        <a
          href="#enquire"
          className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50"
        >
          Contact Us →
        </a>
      </div>
    </section>
  );
}
