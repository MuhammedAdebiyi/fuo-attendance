import Link from "next/link";
import Mark from "./Mark";

export default function AuthShell({ children, asideTitle, asideBody, points }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Form side */}
      <div className="flex flex-col px-5 py-8 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label="Back to the homepage">
            <Mark />
          </Link>
          <Link
            href="/"
            className="text-[0.8125rem] text-muted transition-colors hover:text-ink"
          >
            Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center py-12">
          <div className="w-full max-w-[26rem]">{children}</div>
        </div>

        <p className="font-mono text-[0.6875rem] text-faint">
          Fountain University · Attendance office
        </p>
      </div>

      {/* Aside */}
      <aside className="relative hidden overflow-hidden bg-[#064a24] text-white lg:block">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
        <div className="relative flex h-full flex-col justify-between p-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-white/50">The register</p>
            <h2 className="mt-4 max-w-[18ch] text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              {asideTitle}
            </h2>
            <p className="mt-5 max-w-[38ch] text-[0.9375rem] leading-relaxed text-white/75">
              {asideBody}
            </p>
          </div>

          <ul className="space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#1fbf5f]" />
                <span className="max-w-[40ch] text-sm leading-relaxed text-white/75">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/45">
            2026/2027 session
          </p>
        </div>
      </aside>
    </div>
  );
}
