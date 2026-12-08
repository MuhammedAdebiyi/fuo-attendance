"use client";

import { useEffect, useState } from "react";

const script = [
  ["10:00:00", "session.opened", "CSC 304 · Hall B · Dr. A. Ogunleye", "ok"],
  ["10:00:04", "code.issued", "K3M-8QP · rotates every 60 seconds", "ok"],
  ["10:00:12", "scan.accepted", "Aisha Bello · FUO/22/1043 · on time", "ok"],
  ["10:00:19", "scan.accepted", "Tunde Adebayo · FUO/22/1187 · on time", "ok"],
  ["10:00:26", "scan.rejected", "shared code · student not registered for CSC 304", "bad"],
  ["10:04:31", "late.window", "Grace Effiong · +14 minutes", "warn"],
  ["10:14:02", "manual.mark", "Musa Ibrahim · phone left at home · noted", "warn"],
  ["10:42:17", "correction.approved", "T. Adebayo → present · Dr. A. Ogunleye", "ok"],
  ["10:58:00", "session.closed", "187 present · 23 late · 26 absent", "ok"],
  ["10:58:02", "report.ready", "CSC 304 register · spreadsheet", "ok"],
];

const tone = {
  ok: "text-[#7bf0ad]",
  warn: "text-[#ffd479]",
  bad: "text-[#ff9b8f]",
};

export default function LiveLog() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((prev) => prev + 1), 1700);
    return () => clearInterval(id);
  }, []);

  const cursor = index % script.length;
  const wrapped = index >= script.length;
  const visible = wrapped
    ? script
    : script.slice(0, cursor + 1);
  const shown = visible.slice(-7);

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#04210f]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-[#ff9b8f]/70" />
          <span className="size-2 rounded-full bg-[#ffd479]/70" />
          <span className="size-2 rounded-full bg-[#1fbf5f]/70" />
          <span className="ml-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/45">
            session.log · CSC 304
          </span>
        </span>
        <span className="font-mono text-[0.6875rem] text-white/40">streaming</span>
      </div>

      <div className="min-h-[15.5rem] px-4 py-4 font-mono text-[0.75rem] leading-relaxed sm:text-[0.8125rem]">
        {shown.map((line) => (
          <p
            key={`${line[0]}-${line[1]}`}
            className="log-line flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-1"
          >
            <span className="text-white/35 num">{line[0]}</span>
            <span className={tone[line[3]]}>{line[1]}</span>
            <span className="text-white/55">{line[2]}</span>
          </p>
        ))}
        <p className="flex items-baseline gap-2 py-1 text-white/55">
          <span className="text-[#1fbf5f]">$</span>
          <span className="caret" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}
