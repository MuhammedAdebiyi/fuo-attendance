import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import Hero from "@/components/Hero";
import Counter from "@/components/Counter";
import Steps from "@/components/Steps";
import Showcase from "@/components/Showcase";
import LiveLog from "@/components/LiveLog";
import TiltCard from "@/components/TiltCard";

const steps = [
  {
    n: "01",
    title: "The lecturer opens the session",
    meta: "10:00 · Hall B · CSC 304",
    body: "One tap at the top of the hour and a code appears on the projector. It rotates every sixty seconds, so the photo somebody takes in the corridor is already dead by the time it reaches the group chat.",
  },
  {
    n: "02",
    title: "Students scan once, from their seat",
    meta: "10:00 — 10:10 · on time",
    body: "One scan per person, tied to the course they actually registered for. Borrowed phones, shared screenshots and students registered for a different course are rejected on the spot, and the rejection is logged.",
  },
  {
    n: "03",
    title: "Late is counted, not argued",
    meta: "10:10 — 10:30 · late",
    body: "The first ten minutes are on time, the next twenty are late, and after that a student is absent unless the lecturer marks them in by hand with a written reason. No shouting across the hall.",
  },
  {
    n: "04",
    title: "The register closes itself",
    meta: "10:58 · stored",
    body: "When the lecture ends the register is finished, signed and filed against the course. Nobody types anything up later, and nobody has to reconstruct who was in the room from memory.",
  },
];

const people = [
  {
    tag: "Students",
    title: "Know where you stand, all term",
    body: "Scan once and you are marked in. Your percentage for every course sits on your dashboard the whole semester, so a score slipping in week four is something you see in week four.",
    stat: "91.4%",
    statLabel: "average across your courses",
  },
  {
    tag: "Lecturers",
    title: "Take the roll without stopping the lecture",
    body: "Open the session, project the code, keep talking. The screen counts the room for you and late arrivals land in their own column while you are still at the board.",
    stat: "0",
    statLabel: "minutes of lecture lost to roll call",
  },
  {
    tag: "Administrators",
    title: "See the whole university at once",
    body: "Every course, every level, every session in one view. A department drifting under 75% shows up before the exam board does, with the lectures that lost the most students named underneath.",
    stat: "214",
    statLabel: "courses under one register",
  },
  {
    tag: "Super admins",
    title: "Keep the register defensible",
    body: "Sessions, departments, courses and permissions are yours to set. When a record is challenged, the history of who changed what, when and why is already written down.",
    stat: "100%",
    statLabel: "of changes carry a name",
  },
];

const reports = [
  {
    title: "Course register",
    body: "Every student in a course, every lecture, present or not.",
    format: "Spreadsheet",
  },
  {
    title: "Department summary",
    body: "Attendance by course and by level, formatted for the board.",
    format: "Spreadsheet",
  },
  {
    title: "At-risk list",
    body: "Everyone sitting below the 75% line this semester, named with their courses.",
    format: "Spreadsheet · PDF",
  },
  {
    title: "Session log",
    body: "Codes issued, scans accepted, scans rejected, arrivals by minute.",
    format: "Spreadsheet",
  },
];

const quotes = [
  {
    quote:
      "I start the session on my laptop and never think about it again. The register is done before I pack up my slides.",
    name: "Dr. A. Ogunleye",
    role: "Computer Science",
  },
  {
    quote:
      "I could see I was at 68% in week five instead of finding out in week fourteen. I changed how I was attending.",
    name: "T. Adebayo",
    role: "200 level student",
  },
  {
    quote:
      "Three departments sent me the at-risk list the same morning it was generated. That conversation used to take a month.",
    name: "S. Adeyemi",
    role: "Examinations office",
  },
];

const questions = [
  {
    q: "Do students and staff sign in the same way?",
    a: "Yes. Students, lecturers, administrators and super admins all use one sign-in form. The system reads the account and opens the right place, so nobody picks a role or remembers a second password.",
  },
  {
    q: "What if a student forgets their phone?",
    a: "The lecturer marks them present by hand during the session, with a short note explaining why. The change is saved against the lecturer's name and stays in the log.",
  },
  {
    q: "Can a code be sent to someone who is not in the hall?",
    a: "It expires in sixty seconds and only works for students registered on that course. A code sent to a friend has already rotated twice by the time it arrives.",
  },
  {
    q: "How is attendance worked out?",
    a: "Each lecture is one session. A student's score is the sessions attended divided by the sessions held, and anything below 75% is flagged the week it happens.",
  },
  {
    q: "Can a wrong record be corrected?",
    a: "A student files a correction request and the lecturer who taught the course approves or declines it. Both the request and the decision are kept, with a reason and a date.",
  },
  {
    q: "Do I need a new account every session?",
    a: "No. Your account stays with you for as long as you are at the university. A new academic session simply opens a fresh set of registers.",
  },
];

function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="mt-0.5 size-4 shrink-0 text-mint"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5l3.2 3L13 4.8" />
    </svg>
  );
}

function Sparkline() {
  const points = [62, 58, 66, 71, 64, 74, 79, 72, 84, 88, 83, 92, 96];
  const path = points
    .map((value, index) => {
      const x = (index / (points.length - 1)) * 600;
      const y = 100 - ((value - 50) / 50) * 92;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 600 100"
      className="h-24 w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="figFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1fbf5f" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1fbf5f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L600 100 L0 100 Z`} fill="url(#figFill)" className="bar-x" />
      <path
        d={path}
        fill="none"
        stroke="#0b7a3b"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="draw-path"
        style={{ "--len": 900 }}
      />
      <circle cx="600" cy="8" r="4" fill="#0b7a3b" className="spark-dot" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="flex-1">
        <Hero />

        {/* Figures */}
        <section id="figures" aria-label="Attendance at a glance" className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
            <div className="grid gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { value: 8412, suffix: "", label: "Students on register" },
                { value: 214, suffix: "", label: "Courses this session" },
                { value: 1206, suffix: "", label: "Lectures logged" },
                { value: 96.4, decimals: 1, suffix: "%", label: "Average attendance" },
              ].map((item, index) => (
                <Reveal key={item.label} delay={index * 70} className="group lg:border-l lg:border-line lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                  <p className="text-3xl font-extrabold tracking-tight transition-transform duration-500 group-hover:-translate-y-1 sm:text-4xl">
                    <Counter
                      value={item.value}
                      decimals={item.decimals || 0}
                      suffix={item.suffix}
                    />
                  </p>
                  <p className="mt-2 text-sm text-muted">{item.label}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140} className="mt-12">
              <div className="border-t border-line pt-8">
                <div className="flex items-baseline justify-between">
                  <p className="eyebrow">Attendance, week by week</p>
                  <p className="font-mono text-[0.6875rem] text-faint">
                    week 1 → week 13
                  </p>
                </div>
                <div className="mt-4">
                  <Sparkline />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="relative isolate scroll-mt-24 overflow-hidden border-b border-line bg-gold-strong">
          <div aria-hidden="true" className="hairlines-dark pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="animate-orb pointer-events-none absolute -right-20 top-10 size-80 rounded-full bg-[#1fbf5f]/12 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#7bf0ad]">
                  How it works
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                  One lecture,
                  <br />
                  four moves,
                  <br />
                  <span className="text-[#7bf0ad]">no paperwork.</span>
                </h2>
                <p className="mt-5 max-w-[38ch] text-[0.9375rem] leading-relaxed text-white/70">
                  Everything happens while the lecture is running, from the first
                  minute to the moment the doors close. Nothing is reconstructed
                  afterwards from memory.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/signup" className="btn bg-white text-gold-strong hover:bg-[#eef8f1]">
                    Open your first register
                    <Arrow />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Steps steps={steps} />
              </div>
            </div>
          </div>
        </section>

        {/* Showcase */}
        <section className="border-b border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow">One register, three views</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                  The hall, the phone and the board see the same number.
                </h2>
                <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                  Nothing is re-keyed between screens. A scan at 10:02 in Hall B is
                  the same row the examinations office reads in January.
                </p>
              </div>
            </Reveal>

            <div className="mt-10">
              <Showcase />
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section id="who" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow">Who it&apos;s for</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                  Everyone works from the same register.
                </h2>
                <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">
                  Four kinds of account, one version of the truth. There is no second
                  copy to reconcile and no export to argue over.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {people.map((person, index) => (
                <Reveal key={person.tag} delay={index * 70}>
                  <TiltCard className="h-full">
                    <article className="panel panel-lift flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="eyebrow text-accent">{person.tag}</p>
                        <h3 className="mt-3 text-lg font-semibold tracking-tight">
                          {person.title}
                        </h3>
                        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                          {person.body}
                        </p>
                      </div>
                      <p className="mt-6 flex items-baseline gap-3 border-t border-line pt-5">
                        <span className="text-3xl font-extrabold tracking-tight text-accent num">
                          {person.stat}
                        </span>
                        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
                          {person.statLabel}
                        </span>
                      </p>
                    </article>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* The record */}
        <section id="record" className="relative isolate scroll-mt-24 overflow-hidden border-b border-line bg-bg-soft">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-5" variant="left">
              <p className="eyebrow">The record</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                Nothing is changed quietly.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">
                An attendance record is only worth what it can defend. Every change
                carries a name, a time and a reason, and every lecture keeps the
                moment its code was shown.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Corrections approved by the lecturer who taught the course",
                  "Declined requests answered with a written reason, not silence",
                  "Reports stamped with the lecture and the day they were pulled",
                  "Rejected scans kept, so a shared code can be traced",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-muted">
                    <Check />
                    <span className="max-w-[52ch]">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="lg:col-span-7" variant="right" delay={80}>
              <div className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <span className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" />
                    <span className="eyebrow text-ink">Recent changes</span>
                  </span>
                  <span className="font-mono text-xs text-faint">4 Nov 2026</span>
                </div>
                <ul className="divide-y divide-line">
                  {[
                    ["10:42", "Approved a correction", "Dr. A. Ogunleye", "CSC 304 · marked present instead of late"],
                    ["10:41", "Requested a correction", "T. Adebayo", "Clinic letter attached, two pages"],
                    ["10:14", "Marked a student in", "Dr. A. Ogunleye", "Musa Ibrahim · phone left at home"],
                    ["10:00", "Started the lecture", "Dr. A. Ogunleye", "Hall B · code K3M-8QP"],
                  ].map(([time, action, actor, detail], index) => (
                    <li
                      key={`${time}-${actor}-${index}`}
                      className="log-line grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-5 py-4"
                      style={{ animationDelay: `${index * 110}ms` }}
                    >
                      <span className="pt-0.5 font-mono text-xs text-faint num">{time}</span>
                      <div>
                        <p className="text-sm font-medium">
                          {action} <span className="font-normal text-muted">· {actor}</span>
                        </p>
                        <p className="mt-0.5 text-sm text-faint">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between border-t border-line px-5 py-3">
                  <p className="font-mono text-xs text-faint">3 of 1,284 changes shown</p>
                  <span className="stamp font-mono text-[0.625rem] uppercase tracking-[0.1em] text-accent">
                    signed & sealed
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Reports */}
        <section id="reports" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-5" variant="left">
              <p className="eyebrow">Reports</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                The end-of-term pack, already built.
              </h2>
              <p className="mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted">
                Pull a course, a level or a whole department whenever you need it.
                Everyone below the 75% line comes out flagged, so nobody counts by
                hand the night before the board.
              </p>
              <div className="mt-7 panel inline-flex items-center gap-3 px-4 py-3">
                <span className="grid size-8 place-items-center rounded-full bg-accent/10 text-accent">
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 2v8M5 7l3 3 3-3M3 13h10" />
                  </svg>
                </span>
                <span className="text-sm text-muted">
                  Exported <span className="font-medium text-ink">1,284</span> times
                  this session
                </span>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="border-y border-line">
                {reports.map((report, index) => (
                  <Reveal key={report.title} delay={index * 70}>
                    <div className="row-slide relative flex flex-wrap items-start justify-between gap-x-6 gap-y-3 overflow-hidden border-t border-line px-3 py-5 first:border-t-0 sm:px-4">
                      <div className="relative">
                        <p className="font-medium">{report.title}</p>
                        <p className="mt-1 text-sm text-muted">{report.body}</p>
                      </div>
                      <div className="relative flex shrink-0 items-center gap-4">
                        <span className="whitespace-nowrap rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[0.6875rem] text-faint">
                          {report.format}
                        </span>
                        <span className="row-arrow text-accent">
                          <Arrow className="size-4" />
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quotes */}
        <section className="border-b border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow">From the hall</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                  What people say after a semester on it.
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {quotes.map((item, index) => (
                <Reveal key={item.name} delay={index * 80} variant="blur">
                  <figure className="panel panel-lift flex h-full flex-col justify-between p-6">
                    <span className="quote-mark" aria-hidden="true">
                      “
                    </span>
                    <blockquote className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                      <span className="grid size-9 place-items-center rounded-full bg-accent/10 font-mono text-xs text-accent">
                        {item.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{item.name}</span>
                        <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
                          {item.role}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Getting started */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-5" variant="left">
              <p className="eyebrow">Getting started</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                Your first lecture, start to finish.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">
                This is the whole log of one session, written as it happens. Nothing
                in it was typed afterwards.
              </p>

              <ol className="mt-8 space-y-5">
                {[
                  ["01", "Add your courses and levels", "Imported from the department list, matched to matric numbers."],
                  ["02", "Press start when the lecture begins", "The code appears on the projector and starts rotating."],
                  ["03", "Export when the semester ends", "Registers, summaries and the at-risk list, already formatted."],
                ].map(([n, title, body]) => (
                  <li key={n} className="grid grid-cols-[auto_1fr] gap-4 border-t border-line pt-5 first:border-t-0 first:pt-0">
                    <span className="font-mono text-sm text-accent num">{n}</span>
                    <span>
                      <span className="block text-[0.9375rem] font-bold">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="lg:col-span-7" variant="right" delay={80}>
              <LiveLog />
            </Reveal>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className="scroll-mt-24 border-b border-line bg-bg-soft">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-4" variant="left">
              <p className="eyebrow">Questions</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                The things people ask first.
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">
                Still unsure about something? The attendance office answers its email.
              </p>
              <a
                href="mailto:attendance@fuo.edu.ng"
                className="group mt-5 inline-flex items-center gap-2 text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
              >
                attendance@fuo.edu.ng
                <Arrow className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>

            <div className="lg:col-span-8">
              {questions.map((item, index) => (
                <Reveal key={item.q} delay={index * 50} variant="right">
                  <details className="group border-t border-line first:border-t-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                      <span className="text-[0.9375rem] font-medium">{item.q}</span>
                      <span
                        aria-hidden="true"
                        className="grid size-6 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45 group-open:border-accent group-open:text-accent"
                      >
                        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                          <path d="M8 3v10M3 8h10" />
                        </svg>
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-5 pr-10 text-[0.9375rem] leading-relaxed text-muted">
                      {item.a}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#171717] bg-gold-strong px-6 py-14 shadow-[8px_9px_0_#171717] sm:px-12 sm:py-20">
              <div aria-hidden="true" className="hairlines-dark pointer-events-none absolute inset-0" />
              <div
                aria-hidden="true"
                className="animate-orb pointer-events-none absolute -left-16 -top-16 size-72 rounded-full bg-[#1fbf5f]/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="animate-drift pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-[#1fbf5f]/12 blur-3xl"
              />

              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#7bf0ad]">
                    Ready when you are
                  </p>
                  <h2 className="mt-4 max-w-[20ch] text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                    Start the term with a register that already holds up.
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-white/70">
                    Set the courses up once. From the first lecture, the roll takes
                    care of itself.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Link href="/signup" className="btn bg-white text-gold-strong hover:bg-[#eef8f1]">
                    Create your account
                    <Arrow />
                  </Link>
                  <Link
                    href="/login"
                    className="btn border-white bg-transparent text-white shadow-[5px_6px_0_#02210f] hover:bg-white/10 hover:shadow-[2px_3px_0_#02210f]"
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
