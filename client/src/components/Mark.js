export default function Mark({ compact = false, onDark = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`rock grid size-9 place-items-center rounded-lg border-2 ${
          onDark
            ? "border-white/25 bg-white/10 text-white"
            : "border-[#171717] bg-accent text-white"
        }`}
      >
        <svg
          viewBox="0 0 20 20"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4h4v4H4zM12 4h4v4h-4zM4 12h4v4H4z" />
          <path d="M12 12h1.5M16 12v1.5M12 16h1.5M16 16h.01" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[0.9375rem] font-extrabold tracking-tight ${
              onDark ? "text-white" : "text-ink"
            }`}
          >
            FUO Attendance
          </span>
          <span
            className={`mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] ${
              onDark ? "text-white/55" : "text-faint"
            }`}
          >
            Fountain University
          </span>
        </span>
      )}
    </span>
  );
}
