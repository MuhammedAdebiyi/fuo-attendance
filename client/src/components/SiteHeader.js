import Link from "next/link";
import Mark from "./Mark";
import Arrow from "./Arrow";

const nav = [
  { href: "/#how", label: "How it works" },
  { href: "/#who", label: "Who it's for" },
  { href: "/#record", label: "The record" },
  { href: "/#reports", label: "Reports" },
  { href: "/#questions", label: "Questions" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="FUO Attendance home" className="shrink-0">
          <Mark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden h-10 items-center px-3 text-[0.8125rem] text-muted transition-colors hover:text-ink sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/check-in"
            className="hidden h-10 items-center rounded-[10px] border border-line px-4 text-[0.8125rem] text-ink transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            Check in
          </Link>
          <Link
            href="/signup"
            className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-accent px-4 text-[0.8125rem] font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Create account
            <Arrow className="size-3.5" />
          </Link>
        </div>
      </div>

    </header>
  );
}
