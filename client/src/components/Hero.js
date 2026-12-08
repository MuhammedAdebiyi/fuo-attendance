"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Arrow from "./Arrow";

const CODES = ["K3M-8QP", "R7T-2XN", "B4V-9LD", "H6Q-3ZP", "N2W-7FK", "D8C-5MR"];

const ARRIVALS = [
  ["Aisha Bello", "10:02 · on time"],
  ["Tunde Adebayo", "10:03 · on time"],
  ["Grace Effiong", "10:14 · late"],
  ["Musa Ibrahim", "10:04 · on time"],
  ["Chidera Nwosu", "10:05 · on time"],
  ["Halima Yusuf", "10:21 · late"],
  ["Ifeoma Eze", "10:06 · on time"],
];

const HEADLINE = [
  ["Attendance", false],
  ["that", false],
  ["holds", false],
  ["up,", true],
  ["lecture", false],
  ["after", false],
  ["lecture.", false],
];

const QR_PATTERN = [
  [1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 1],
  [0, 0, 0, 1, 1, 0, 0],
  [1, 1, 0, 1, 0, 1, 0],
  [1, 0, 0, 0, 1, 0, 0],
  [1, 1, 1, 0, 1, 1, 1],
];

function pad(value) {
  return String(value).padStart(2, "0");
}

function QrBlock({ seed }) {
  return (
    <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-md border border-line bg-white p-1.5">
      <div className="grid h-full w-full grid-cols-7 grid-rows-7 gap-[2px]">
        {QR_PATTERN.flatMap((row, y) =>
          row.map((cell, x) => {
            const on = cell === 1 && (x + y + seed) % 3 !== 0;
            const pulse = (x * 7 + y * 3 + seed) % 11 === 0;
            return (
              <span
                key={`${x}-${y}`}
                className={`qr-cell ${on ? "on" : ""} ${on && pulse ? "pulse" : ""}`}
                style={{ backgroundColor: on ? undefined : "rgba(6,74,36,0.08)" }}
              />
            );
          }),
        )}
      </div>
      <span className="scan-line" aria-hidden="true" />
    </div>
  );
}

function LiveSession() {
  const [tick, setTick] = useState(0);
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const id = setInterval(() => {
      setTick((prev) => prev + 1);
      update();
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const secondsLeft = 60 - (tick % 60);
  const codeIndex = Math.floor(tick / 60) % CODES.length;
  const code = CODES[codeIndex];
  const present = Math.min(213, 187 + Math.floor(tick / 7));
  const pct = ((present / 213) * 100).toFixed(1);
  const late = Math.min(38, 23 + Math.floor(tick / 40));
  const onTime = present - late;
  const absent = Math.max(0, 213 - present);
  const arrivalIndex = Math.floor(tick / 5);
  const arrival = ARRIVALS[arrivalIndex % ARRIVALS.length];
  const previous = ARRIVALS[(arrivalIndex + ARRIVALS.length - 1) % ARRIVALS.length];
  const clock = now
    ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : "--:--:--";

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-accent/5 blur-2xl" />

      {/* Live arrival feed */}
      <div className="mb-3 flex items-center gap-3 overflow-hidden rounded-xl border border-line bg-white/95 px-4 py-3 shadow-[0_18px_36px_-24px_rgba(6,74,36,0.3)] backdrop-blur">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8.5l3.2 3L13 4.8" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span key={arrivalIndex} className="toast block truncate text-sm font-medium">
            {arrival[0]} checked in
          </span>
          <span className="mt-0.5 block truncate font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
            Student · {arrival[1]}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
          <span className="size-1.5 rounded-full bg-mint animate-pulse-dot" />
          live
        </span>
      </div>

      <div className="panel overflow-hidden shadow-[0_34px_70px_-34px_rgba(6,74,36,0.35)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-mint animate-pulse-dot" />
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink">
              Lecture in progress
            </span>
          </span>
          <span className="font-mono text-[0.6875rem] text-faint num">{clock}</span>
        </div>

        <div className="px-5 pt-6 pb-5">
          <p className="font-mono text-xs text-faint">CSC 304</p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight">
            Database Systems
          </h2>
          <p className="mt-1 text-sm text-muted">
            Dr. A. Ogunleye · Hall B · 200 level
          </p>

          <div className="mt-7">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow">In the room</span>
              <span className="text-xs text-faint num">of 213 registered</span>
            </div>
            <p className="mt-2 flex items-baseline gap-2">
              <span
                className="text-[2.5rem] font-semibold leading-none tracking-tight num"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {present}
              </span>
              <span className="text-sm text-mint num">{pct}%</span>
            </p>
            <div
              className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line"
              role="img"
              aria-label={`${present} of 213 students have checked in`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-bright to-accent transition-[width] duration-700 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
              {[
                ["On time", onTime],
                ["Late", late],
                ["Absent", absent],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow">{label}</dt>
                  <dd className="mt-1.5 text-base font-medium num">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line bg-bg-soft px-5 py-4">
          <div className="flex items-center gap-3.5">
            <QrBlock seed={codeIndex} />
            <div>
              <p className="eyebrow">Today&apos;s code</p>
              <p
                key={code}
                className="announce mt-1.5 font-mono text-lg font-medium tracking-[0.2em] text-accent"
              >
                {code}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="eyebrow">Rotates in</p>
            <p className="mt-1.5 font-mono text-lg font-medium tracking-tight num">
              00:{pad(secondsLeft)}
            </p>
            <div className="mt-2 h-1 w-16 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent"
                style={{
                  width: `${(secondsLeft / 60) * 100}%`,
                  transition: "width 1s linear",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating stats */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="animate-float-a panel px-4 py-3.5">
          <p className="eyebrow">Term average</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight num">91.4%</p>
          <p className="mt-1 text-xs text-faint">Across all your courses</p>
        </div>
        <div className="animate-float-b panel border-accent/25 px-4 py-3.5">
          <p className="eyebrow text-accent">Needs attention</p>
          <p className="mt-1.5 text-sm font-medium">MTH 202 is at 68.2%</p>
          <p className="mt-1 text-xs text-faint">Below the 75% line</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);

  function onMove(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    node.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative isolate overflow-hidden border-b border-line"
    >
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-20" />
      <div aria-hidden="true" className="hairlines pointer-events-none absolute inset-0 -z-20" />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute -left-24 top-1/3 -z-10 size-72 rounded-full bg-[#1fbf5f]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3.5 py-1.5 backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" />
              <span className="text-xs text-muted">
                CSC 304 is live right now · Hall B
              </span>
            </div>

            <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
              {HEADLINE.map(([word, accent], index) => (
                <span
                  key={`${word}-${index}`}
                  className={`word ${accent ? "text-accent" : ""}`}
                  style={{ animationDelay: `${120 + index * 75}ms` }}
                >
                  {word}
                </span>
              ))}
            </h1>

            <p
              className="animate-rise mx-auto mt-6 max-w-[40rem] text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
              style={{ animationDelay: "800ms" }}
            >
              One register for the whole university. Students scan once at the front
              of the hall, the code rotates every sixty seconds, and the register
              closes itself when the lecture does.
            </p>

            <div
              className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
              style={{ animationDelay: "920ms" }}
            >
              <Link href="/signup" className="btn btn-light w-full sm:w-auto">
                Create your account
                <Arrow />
              </Link>
              <a href="#how" className="btn btn-outline w-full sm:w-auto">
                Watch a lecture run
              </a>
            </div>

            <dl
              className="animate-rise mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6 text-left"
              style={{ animationDelay: "1040ms" }}
            >
              {[
                ["8,412", "students"],
                ["214", "courses"],
                ["75%", "pass line"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-xl font-semibold tracking-tight num sm:text-2xl">
                    {value}
                  </dt>
                  <dd className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise" style={{ animationDelay: "420ms" }}>
            <LiveSession />
          </div>
        </div>
      </div>
    </section>
  );
}
