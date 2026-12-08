"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

const TITLE = [
  { word: "Scan", rots: [-3, 2, -1, 3], offset: 0 },
  { word: "in,", rots: [3, -2, 1], offset: 4 },
  { word: "Sit", rots: [-1, 3, -2], offset: 7 },
  { word: "down", rots: [1, -3, 2, -1], offset: 10 },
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

function TitleWord({ word, rots, offset }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {word.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="hero-char"
          style={{
            "--r": `${rots[index]}deg`,
            animationDelay: `${60 + (offset + index) * 40}ms`,
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

function QrBlock({ seed }) {
  return (
    <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-md border-2 border-[#171717] bg-white p-1.5">
      <div className="grid h-full w-full grid-cols-7 grid-rows-7 gap-[2px]">
        {QR_PATTERN.flatMap((row, y) =>
          row.map((cell, x) => {
            const on = cell === 1 && (x + y + seed) % 3 !== 0;
            const pulse = (x * 7 + y * 3 + seed) % 11 === 0;
            return (
              <span
                key={`${x}-${y}`}
                className={`qr-cell ${on ? "on" : ""} ${on && pulse ? "pulse" : ""}`}
                style={{ backgroundColor: on ? undefined : "rgba(23,23,23,0.08)" }}
              />
            );
          }),
        )}
      </div>
      <span className="scan-line" aria-hidden="true" />
    </div>
  );
}

function RobotMascot() {
  return (
    <svg
      viewBox="0 0 1000 520"
      className="w-full"
      role="img"
      aria-label="A green robot holding a phone with a QR code while paper attendance sheets fly away"
    >
      <g className="animate-float float-after">
        <g transform="translate(70 70) rotate(-22)">
          <rect
            width="90"
            height="112"
            rx="6"
            fill="#fff"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M18 28H70M18 48H62M18 68H72M18 88H48"
            fill="none"
            stroke="#171717"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(170 10) rotate(14)">
          <rect
            width="90"
            height="112"
            rx="6"
            fill="#fff"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M18 28H70M18 48H62M18 68H72M18 88H48"
            fill="none"
            stroke="#171717"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M205 160L250 205M165 185L200 235M115 205L135 245"
          fill="none"
          stroke="#171717"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M500 120V62"
        fill="none"
        stroke="#171717"
        strokeWidth="10"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        cx="500"
        cy="48"
        r="22"
        fill="#bef264"
        className="animate-pulse"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M390 340H610L650 480H350Z"
        fill="#0f8a43"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        x="340"
        y="115"
        width="320"
        height="235"
        rx="60"
        fill="#22c55e"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect
        x="375"
        y="150"
        width="250"
        height="150"
        rx="40"
        fill="#08190f"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g fill="#bef264">
        <ellipse cx="445" cy="210" rx="24" ry="32" />
        <ellipse cx="555" cy="210" rx="24" ry="32" />
      </g>
      <path
        d="M455 262Q500 292 545 262"
        fill="none"
        stroke="#bef264"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M385 375C300 440 240 420 235 340"
        fill="none"
        stroke="#171717"
        strokeWidth="48"
        strokeLinecap="round"
      />
      <path
        d="M385 375C300 440 240 420 235 340"
        fill="none"
        stroke="#22c55e"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <g transform="rotate(-10 220 270)">
        <rect x="140" y="170" width="160" height="230" rx="24" fill="#171717" />
        <rect x="152" y="184" width="136" height="202" rx="14" fill="#fff" />
        <g transform="translate(166 205)">
          <rect x="0" y="0" width="36" height="36" fill="#171717" />
          <rect x="6" y="6" width="24" height="24" fill="#fff" />
          <rect x="12" y="12" width="12" height="12" fill="#171717" />
          <rect x="72" y="0" width="36" height="36" fill="#171717" />
          <rect x="78" y="6" width="24" height="24" fill="#fff" />
          <rect x="84" y="12" width="12" height="12" fill="#171717" />
          <rect x="0" y="72" width="36" height="36" fill="#171717" />
          <rect x="6" y="78" width="24" height="24" fill="#fff" />
          <rect x="12" y="84" width="12" height="12" fill="#171717" />
          <rect x="36" y="0" width="12" height="12" fill="#171717" />
          <rect x="60" y="12" width="12" height="12" fill="#171717" />
          <rect x="36" y="24" width="12" height="12" fill="#171717" />
          <rect x="48" y="36" width="12" height="12" fill="#171717" />
          <rect x="0" y="36" width="12" height="12" fill="#171717" />
          <rect x="12" y="48" width="12" height="12" fill="#171717" />
          <rect x="24" y="36" width="12" height="12" fill="#171717" />
          <rect x="72" y="36" width="12" height="12" fill="#171717" />
          <rect x="96" y="48" width="12" height="12" fill="#171717" />
          <rect x="84" y="60" width="12" height="12" fill="#171717" />
          <rect x="36" y="60" width="12" height="12" fill="#171717" />
          <rect x="60" y="60" width="12" height="12" fill="#171717" />
          <rect x="48" y="72" width="12" height="12" fill="#171717" />
          <rect x="72" y="84" width="12" height="12" fill="#171717" />
          <rect x="96" y="72" width="12" height="12" fill="#171717" />
          <rect x="36" y="96" width="12" height="12" fill="#171717" />
          <rect x="60" y="96" width="12" height="12" fill="#171717" />
          <rect x="84" y="96" width="12" height="12" fill="#171717" />
          <rect x="96" y="96" width="12" height="12" fill="#171717" />
          <rect x="72" y="48" width="12" height="12" fill="#171717" />
        </g>
        <rect
          x="166"
          y="332"
          width="108"
          height="34"
          rx="17"
          fill="#22c55e"
          stroke="#171717"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M206 349L216 359L236 340"
          fill="none"
          stroke="#171717"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
      <circle
        cx="240"
        cy="405"
        r="32"
        fill="#22c55e"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M615 375C690 445 750 420 765 350"
        fill="none"
        stroke="#171717"
        strokeWidth="48"
        strokeLinecap="round"
      />
      <path
        d="M615 375C690 445 750 420 765 350"
        fill="none"
        stroke="#22c55e"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <g transform="rotate(7 800 240)">
        <rect x="722" y="134" width="190" height="220" rx="16" fill="#171717" />
        <rect
          x="710"
          y="122"
          width="190"
          height="220"
          rx="16"
          fill="#bef264"
          stroke="#171717"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <g>
          <rect
            x="734"
            y="151"
            width="30"
            height="30"
            rx="6"
            fill="#fff"
            stroke="#171717"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M741 165L748 173L762 155"
            fill="none"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M784 167H872"
            fill="none"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
        <g>
          <rect
            x="734"
            y="206"
            width="30"
            height="30"
            rx="6"
            fill="#fff"
            stroke="#171717"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M741 220L748 228L762 210"
            fill="none"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M784 222H872"
            fill="none"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
        <g>
          <rect
            x="734"
            y="261"
            width="30"
            height="30"
            rx="6"
            fill="#fff"
            stroke="#171717"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M741 275L748 283L762 265"
            fill="none"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M784 277H872"
            fill="none"
            stroke="#171717"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      </g>
      <circle
        cx="765"
        cy="352"
        r="32"
        fill="#22c55e"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect x="130" y="468" width="752" height="34" rx="12" fill="#171717" />
      <rect
        x="118"
        y="455"
        width="752"
        height="34"
        rx="12"
        fill="#fff"
        stroke="#171717"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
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
  const clock = now
    ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : "--:--:--";

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Live arrival feed */}
      <div className="mb-3 flex items-center gap-3 overflow-hidden rounded-xl border-2 border-[#171717] bg-white px-4 py-3 shadow-[4px_5px_0_#171717]">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8.5l3.2 3L13 4.8" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span key={arrivalIndex} className="toast block truncate text-sm font-bold">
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

      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b-2 border-[#171717] px-5 py-3.5">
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
          <h2 className="mt-1.5 text-xl tracking-tight">Database Systems</h2>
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
                className="text-[2.5rem] font-extrabold leading-none tracking-tight num"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {present}
              </span>
              <span className="text-sm font-bold text-mint num">{pct}%</span>
            </p>
            <div
              className="mt-4 h-1.5 w-full overflow-hidden rounded-full border border-[#171717] bg-[#f0f0ed]"
              role="img"
              aria-label={`${present} of 213 students have checked in`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-bright to-accent transition-[width] duration-700 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t-2 border-[#171717] pt-4">
              {[
                ["On time", onTime],
                ["Late", late],
                ["Absent", absent],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow">{label}</dt>
                  <dd className="mt-1.5 text-base font-bold num">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t-2 border-[#171717] bg-[#f0f0ed] px-5 py-4">
          <div className="flex items-center gap-3.5">
            <QrBlock seed={codeIndex} />
            <div>
              <p className="eyebrow">Today&apos;s code</p>
              <p
                key={code}
                className="announce mt-1.5 font-mono text-lg font-bold tracking-[0.2em] text-accent"
              >
                {code}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="eyebrow">Rotates in</p>
            <p className="mt-1.5 font-mono text-lg font-bold tracking-tight num">
              00:{pad(secondsLeft)}
            </p>
            <div className="mt-2 h-1 w-16 overflow-hidden rounded-full border border-[#171717] bg-white">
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
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="animate-float-a float-after panel px-4 py-3.5">
          <p className="eyebrow">Term average</p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight num">91.4%</p>
          <p className="mt-1 text-xs text-faint">Across all your courses</p>
        </div>
        <div className="animate-float-b float-after panel px-4 py-3.5">
          <p className="eyebrow">Needs attention</p>
          <p className="mt-1.5 text-sm font-bold">MTH 202 is at 68.2%</p>
          <p className="mt-1 text-xs text-faint">Below the 75% line</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f0f0ed] text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
          <h1
            aria-label="Scan in, sit down"
            className="relative z-10 text-center font-anton text-[clamp(4rem,23vw,16rem)] uppercase leading-[0.98] lg:text-[min(15.5vw,11.75rem)]"
          >
            <span aria-hidden="true">
              {TITLE.map((part) => (
                <span key={part.word} className="contents">
                  <TitleWord {...part} />
                  {part.word === "Scan" || part.word === "Sit" ? " " : null}
                  {part.word === "in," ? <br /> : null}
                </span>
              ))}
            </span>
          </h1>

          {/* Single choreography: letters (0–1.1s) → copy (0.85s) →
              robot (1.05s) → live card (1.25s) → idle floats (1.7s). */}
          <div
            className="animate-rise text-center lg:pt-6 lg:text-left"
            style={{ animationDelay: "850ms" }}
          >
            <p className="mx-auto max-w-sm text-2xl font-extrabold leading-tight lg:mx-0">
              QR attendance for lecturers who&apos;d rather teach{" "}
              <em>and</em> students who hate queues.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-5 lg:flex-col lg:items-start">
              <Link href="/signup" className="btn bg-accent-bright">
                Create your account
              </Link>
              <a href="#how" className="btn">
                Watch a lecture run
              </a>
            </div>
          </div>
        </div>

        <div
          className="relative z-0 mx-auto -mt-2 max-w-5xl animate-rise sm:-mt-8 lg:-mt-12"
          style={{ animationDelay: "1050ms" }}
        >
          <RobotMascot />
        </div>

        <div
          className="mx-auto mt-12 max-w-md animate-rise"
          style={{ animationDelay: "1250ms" }}
        >
          <LiveSession />
        </div>
      </div>
    </section>
  );
}
