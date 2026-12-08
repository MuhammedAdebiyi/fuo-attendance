"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Mark from "./Mark";
import Arrow from "./Arrow";

const nav = [
  { href: "/#how", label: "How it works", id: "how" },
  { href: "/#who", label: "Who it's for", id: "who" },
  { href: "/#record", label: "The record", id: "record" },
  { href: "/#reports", label: "Reports", id: "reports" },
  { href: "/#questions", label: "Questions", id: "questions" },
];

const announcements = [
  { text: "2026/2027 session is open — registers start fresh", cta: "Set yours up", href: "/signup" },
  { text: "1,206 lectures logged this session, 96.4% average attendance", cta: "See the numbers", href: "/#figures" },
  { text: "CSC 304 is running in Hall B — 187 of 213 already in the room", cta: "How a lecture runs", href: "/#how" },
];

export default function SiteHeader() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const [announce, setAnnounce] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    function onScroll() {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        setScrolled(window.scrollY > 12);

        let current = null;
        for (const item of nav) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= 140) current = item.id;
        }
        setActive(current);
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(
      () => setAnnounce((prev) => (prev + 1) % announcements.length),
      5200,
    );
    return () => clearInterval(id);
  }, []);

  const current = announcements[announce];

  return (
    <>
      <div className="relative z-50 overflow-hidden bg-gold-strong text-white">
        <div
          key={announce}
          className="announce mx-auto flex max-w-6xl items-center justify-center gap-3 px-5 py-2 text-center sm:px-8"
        >
          <span className="hidden size-1.5 shrink-0 rounded-full bg-[#1fbf5f] sm:block animate-pulse-dot" />
          <p className="truncate text-xs tracking-tight text-white/80">
            {current.text}
          </p>
          <Link
            href={current.href}
            className="group hidden shrink-0 items-center gap-1 text-xs font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white sm:inline-flex"
          >
            {current.cta}
            <Arrow className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-line bg-white/92 shadow-[0_10px_30px_-24px_rgba(6,74,36,0.6)] backdrop-blur-md"
            : "border-transparent bg-white/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" aria-label="FUO Attendance home" className="shrink-0">
            <span className="sm:hidden">
              <Mark compact />
            </span>
            <span className="hidden sm:block">
              <Mark />
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active === item.id ? "true" : undefined}
                className={`nav-link text-[0.8125rem] transition-colors ${
                  active === item.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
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
              href="/signup"
              className="btn inline-flex h-10 items-center gap-2 rounded-[10px] bg-accent px-4 text-[0.8125rem] font-medium text-white hover:bg-accent-hover"
            >
              Create account
              <Arrow className="size-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label="Toggle navigation"
              className="grid size-10 place-items-center rounded-[10px] border border-line text-ink xl:hidden"
            >
              <svg viewBox="0 0 20 20" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h9" />}
              </svg>
            </button>
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent to-[#1fbf5f] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        <div
          className={`overflow-hidden border-t border-line bg-white/95 backdrop-blur-md transition-[max-height,opacity] duration-400 xl:hidden ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            <ul className="grid gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-bg-soft hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-2 border-t border-line pt-4">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="btn btn-outline h-10 flex-1 text-sm"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="btn btn-light h-10 flex-1 text-sm"
              >
                Create account
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
