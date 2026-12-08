"use client";

import { useEffect, useRef, useState } from "react";

export default function Steps({ steps }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    function onScroll() {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const travelled = window.innerHeight * 0.62 - rect.top;
        const value = Math.max(0, Math.min(1, travelled / rect.height));
        setProgress(value);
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

  const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="absolute left-[1.4rem] top-2 hidden h-full w-px bg-white/12 sm:block"
      >
        <div
          className="track-fill h-full w-px bg-gradient-to-b from-[#1fbf5f] to-[#1fbf5f]/30"
          style={{ transform: `scaleY(${progress})` }}
        />
      </div>

      <ol className="relative">
        {steps.map((step, index) => {
          const isActive = index <= active;
          return (
            <li
              key={step.n}
              className={`relative grid grid-cols-[auto_1fr] gap-x-5 border-t border-white/10 py-7 first:border-t-0 first:pt-0 sm:gap-x-8 ${
                isActive ? "opacity-100" : "opacity-45"
              } transition-opacity duration-500`}
            >
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-full border font-mono text-xs transition-all duration-500 ${
                  isActive
                    ? "border-[#1fbf5f]/60 bg-[#1fbf5f]/15 text-[#7bf0ad]"
                    : "border-white/15 text-white/50"
                }`}
              >
                {step.n}
              </span>
              <div className="pt-1.5">
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-white/70">
                  {step.body}
                </p>
                <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/40">
                  {step.meta}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
