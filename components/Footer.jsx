const socials = ["Facebook", "LinkedIn", "Twitter", "Instagram", "YouTube"];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <span className="text-xl font-bold text-blue-600">accredian</span>
            <p className="mt-2 text-xs text-slate-400">credentials that matter</p>
            <div className="mt-4 flex gap-3">
              {socials.map((s) => (
                <span
                  key={s}
                  aria-label={s}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-500"
                >
                  {s[0]}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Accredian</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>About</li>
              <li>Blog</li>
              <li>Why Accredian</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Contact Us</h4>
            <p className="mt-3 text-sm text-slate-500">
              Email us:{" "}
              <a href="mailto:enterprise@accredian.com" className="text-blue-600">
                accredianenterprise@gamil.com
              </a>
            </p>
            <p className="mt-2 max-w-xs text-sm text-slate-500">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Accredian — A Brand of FullStack Education Pvt Ltd. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
}
