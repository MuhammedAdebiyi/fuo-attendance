"use client";

import { useState } from "react";

const tabs = [
  { id: "hall", label: "In the hall" },
  { id: "phone", label: "On your phone" },
  { id: "board", label: "For the board" },
];

const arrivals = [4, 11, 26, 47, 72, 104, 138, 161, 176, 187];
const courses = [
  { code: "CSC 304", name: "Database Systems", pct: 94.2 },
  { code: "CSC 312", name: "Operating Systems", pct: 88.6 },
  { code: "GST 103", name: "Use of English", pct: 81.9 },
  { code: "MTH 202", name: "Statistics II", pct: 68.2, atRisk: true },
];

const board = [
  ["CSC 304", "200 level", "94.2%", false],
  ["CSC 312", "200 level", "88.6%", false],
  ["ACC 214", "100 level", "79.4%", false],
  ["MTH 202", "200 level", "68.2%", true],
  ["PHY 204", "200 level", "71.0%", true],
];

function HallPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
      <div className="projector relative overflow-hidden rounded-xl border border-white/10 p-6 text-white">
        <div aria-hidden="true" className="hairlines-dark pointer-events-none absolute inset-0" />
        <div className="relative">
          <div className="flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/50">
            <span>Hall B · projector</span>
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-[#1fbf5f] animate-pulse-dot" />
              live
            </span>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <div className="relative h-[132px] w-[132px] shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white p-2">
              <div className="grid h-full w-full grid-cols-9 grid-rows-9 gap-[2px]">
                {Array.from({ length: 81 }).map((_, i) => {
                  const x = i % 9;
                  const y = Math.floor(i / 9);
                  const ring = x < 3 && y < 3;
                  const on = ring
                    ? x === 1 && y === 1
                      ? false
                      : x === 1 || y === 1 || (x === 0 && y === 0) || x === 2 || y === 2
                    : (x * 5 + y * 3) % 3 === 0;
                  return (
                    <span
                      key={i}
                      className={`qr-cell ${on ? "on" : ""}`}
                      style={{
                        backgroundColor: on ? "#064a24" : "rgba(6,74,36,0.1)",
                        transitionDelay: `${(x + y) * 12}ms`,
                      }}
                    />
                  );
                })}
              </div>
              <span className="scan-line" aria-hidden="true" />
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-white/50">
                CSC 304 · Database Systems
              </p>
              <p className="mt-3 font-mono text-3xl font-medium tracking-[0.18em] text-[#7bf0ad]">
                K3M-8QP
              </p>
              <p className="mt-3 text-sm text-white/60">
                Rotates in 00:42 · only students registered for CSC 304 can use it.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/45">
            <span>Scan the code on screen</span>
            <span>No phone? Your lecturer marks you in.</span>
          </div>
        </div>
      </div>

      <div className="panel p-6">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Arrivals, first 30 minutes</p>
          <p className="text-xs text-faint num">10:00 — 10:30</p>
        </div>
        <div className="mt-6 flex h-44 items-end gap-2">
          {arrivals.map((value, index) => (
            <div key={index} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="bar w-full rounded-t-[3px] bg-gradient-to-t from-accent to-[#1fbf5f]"
                style={{
                  height: `${(value / 213) * 100}%`,
                  animationDelay: `${index * 70}ms`,
                  opacity: value === 187 ? 1 : 0.55 + index * 0.045,
                }}
              />
              <span className="font-mono text-[0.625rem] text-faint num">
                {index % 2 === 0 ? `10:${String(index * 3).padStart(2, "0")}` : ""}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-4 border-t border-line pt-4">
          {[
            ["On time", "164"],
            ["Late", "23"],
            ["Absent", "26"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="eyebrow">{label}</p>
              <p className="mt-1.5 text-lg font-medium num">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhonePanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
      <div className="panel p-6">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">Your attendance · week 9</p>
          <p className="text-xs text-faint">Updated 2 minutes ago</p>
        </div>

        <div className="mt-6 space-y-5">
          {courses.map((course, index) => (
            <div key={course.code}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium">
                  {course.code}
                  <span className="ml-2 font-normal text-muted">{course.name}</span>
                </span>
                <span
                  className={`text-sm font-medium num ${
                    course.atRisk ? "text-[#b42318]" : "text-accent"
                  }`}
                >
                  {course.pct}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-line">
                <div
                  className={`bar-x h-full rounded-full ${
                    course.atRisk
                      ? "bg-[#b42318]"
                      : "bg-gradient-to-r from-accent to-[#1fbf5f]"
                  }`}
                  style={{ width: `${course.pct}%`, animationDelay: `${index * 110}ms` }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-faint">
          Anything under 75% is flagged the week it drops, not at the end of the
          semester.
        </p>
      </div>

      <div className="panel flex flex-col justify-between p-6">
        <div>
          <p className="eyebrow">Term average</p>
          <p className="mt-3 text-5xl font-extrabold tracking-tight num">91.4%</p>
          <p className="mt-2 text-sm text-muted">
            Across four courses, 36 lectures held so far.
          </p>
        </div>

        <div className="mt-8">
          <div className="relative h-24">
            <svg viewBox="0 0 300 100" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1fbf5f" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#1fbf5f" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 78 L33 66 L66 70 L100 52 L133 58 L166 40 L200 44 L233 26 L266 30 L300 14 L300 100 L0 100 Z"
                fill="url(#sparkFill)"
                className="bar-x"
                style={{ transformOrigin: "left bottom" }}
              />
              <path
                d="M0 78 L33 66 L66 70 L100 52 L133 58 L166 40 L200 44 L233 26 L266 30 L300 14"
                fill="none"
                stroke="#0b7a3b"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="draw-path"
                style={{ "--len": 460 }}
              />
              <circle cx="300" cy="14" r="4" fill="#0b7a3b" className="spark-dot" />
            </svg>
          </div>
          <div className="mt-2 flex justify-between font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
            <span>Week 1</span>
            <span>Week 9</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-4">
          <div>
            <p className="eyebrow">Scans accepted</p>
            <p className="mt-1.5 text-lg font-medium num">34</p>
          </div>
          <div>
            <p className="eyebrow">Corrections</p>
            <p className="mt-1.5 text-lg font-medium num">1</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BoardPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="eyebrow text-ink">Department summary · Computer Science</span>
          <span className="font-mono text-xs text-faint">4 Nov 2026</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[26rem] text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
              <th className="px-5 py-3 font-normal">Course</th>
              <th className="px-5 py-3 font-normal">Level</th>
              <th className="px-5 py-3 text-right font-normal">Attendance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {board.map(([code, level, pct, atRisk], index) => (
              <tr key={code} className="log-line" style={{ animationDelay: `${index * 90}ms` }}>
                <td className="px-5 py-3.5 font-medium">{code}</td>
                <td className="px-5 py-3.5 text-muted">{level}</td>
                <td
                  className={`px-5 py-3.5 text-right font-medium num ${
                    atRisk ? "text-[#b42318]" : "text-accent"
                  }`}
                >
                  {pct}
                  {atRisk && (
                    <span className="ml-2 rounded-full border border-[#b42318]/30 bg-[#b42318]/8 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em]">
                      below 75
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <div className="border-t border-line px-5 py-3">
          <p className="font-mono text-xs text-faint">
            214 courses · pulled for the exam board in one click
          </p>
        </div>
      </div>

      <div className="panel flex flex-col justify-between p-6">
        <div>
          <p className="eyebrow text-accent">Flagged automatically</p>
          <p className="mt-3 text-2xl font-extrabold tracking-tight">
            Two courses are drifting.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            MTH 202 has fallen below the line three weeks running. The register says
            which lectures lost the most students, so the department can ask while
            there is still term left.
          </p>
        </div>

        <ul className="mt-6 space-y-3 border-t border-line pt-5">
          {[
            "Course register · spreadsheet",
            "Department summary · spreadsheet",
            "At-risk list · spreadsheet, PDF",
            "Session log · codes issued and scans",
          ].map((item, index) => (
            <li
              key={item}
              className="log-line flex items-center gap-3 text-sm text-muted"
              style={{ animationDelay: `${360 + index * 90}ms` }}
            >
              <span className="size-1.5 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const panels = {
  hall: HallPanel,
  phone: PhonePanel,
  board: BoardPanel,
};

export default function Showcase() {
  const [tab, setTab] = useState("hall");
  const Panel = panels[tab];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Product views">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`tab-btn rounded-full border px-4 py-2 text-sm ${
              tab === item.id
                ? "border-transparent"
                : "border-line text-muted hover:border-line-soft hover:text-ink"
            }`}
          >
            {tab === item.id && <span className="tab-ink" aria-hidden="true" />}
            {item.label}
          </button>
        ))}
      </div>

      <div key={tab} role="tabpanel" className="tab-panel mt-7">
        <Panel />
      </div>
    </div>
  );
}
