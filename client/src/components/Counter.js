"use client";

import { useEffect, useRef, useState } from "react";

function easeOutQuint(value) {
  return 1 - Math.pow(1 - value, 5);
}

export default function Counter({
  value,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 1400,
  className = "",
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let started = false;

    if (reduced || typeof IntersectionObserver === "undefined") {
      const id = setTimeout(() => setDisplay(value), 0);
      return () => clearTimeout(id);
    }

    const run = () => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        setDisplay(value * easeOutQuint(t));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(node);

    const fallback = setTimeout(() => {
      if (!started) {
        started = true;
        setDisplay(value);
      }
    }, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  const formatted = display.toLocaleString("en-NG", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={`num ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
