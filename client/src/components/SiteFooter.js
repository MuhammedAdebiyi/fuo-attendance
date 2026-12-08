import Link from "next/link";
import Mark from "./Mark";

const explore = [
  { href: "/#how", label: "How it works" },
  { href: "/#who", label: "Who it's for" },
  { href: "/#record", label: "The record" },
  { href: "/#reports", label: "Reports" },
  { href: "/#questions", label: "Questions" },
];

const account = [
  { href: "/login", label: "Sign in" },
  { href: "/signup", label: "Create an account" },
  { href: "/#how", label: "How a lecture runs" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#08190f] text-white">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Mark onDark />
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-white/70">
              Lecture attendance for Fountain University. One register, kept
              honestly, for every student and every lecturer in the hall.
            </p>
            <p className="mt-6 font-mono text-xs text-white/50">
              2026/2027 academic session
            </p>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="text-xs font-bold uppercase tracking-[0.14em] text-[#4ade80]">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-white/65 transition-colors hover:text-[#4ade80]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-account">
            <h2 id="footer-account" className="text-xs font-bold uppercase tracking-[0.14em] text-[#4ade80]">
              Your account
            </h2>
            <ul className="mt-4 space-y-3">
              {account.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-white/65 transition-colors hover:text-[#4ade80]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#4ade80]">Attendance office</h2>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-white/70">
              <p>Fountain University</p>
              <p>Oke-Osun, Osogbo</p>
              <p>Osun State, Nigeria</p>
            </address>
            <a
              href="mailto:attendance@fuo.edu.ng"
              className="mt-4 inline-block text-sm font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#4ade80] hover:decoration-[#4ade80]"
            >
              attendance@fuo.edu.ng
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="mt-14 select-none overflow-hidden px-2">
        <p className="wordmark">FUO ATTENDANCE</p>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Fountain University. All rights reserved.</p>
          <p>Every lecture counted. Every record kept.</p>
        </div>
      </div>
    </footer>
  );
}
