import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";

const steps = [
  {
    n: "01",
    title: "The lecturer starts the session",
    body: "At the top of the hour the lecturer presses start and a code appears on the projector. The code changes every minute, so a photo taken in the corridor is useless by the time anyone shares it.",
  },
  {
    n: "02",
    title: "Students scan the code once",
    body: "Each student points their phone at the screen and they are marked present. One scan per person, tied to the course they actually registered for. Borrowed phones and shared codes do not work.",
  },
  {
    n: "03",
    title: "Late arrivals are counted, not guessed",
    body: "The first ten minutes count as on time, the next twenty as late. After that a student is absent, unless their lecturer marks them in by hand with a reason written down.",
  },
  {
    n: "04",
    title: "The register closes on its own",
    body: "When the lecture ends the register is finished and stored against the course. Nothing has to be typed up afterwards, and nobody has to remember who was there.",
  },
];

const people = [
  {
    tag: "Students",
    title: "Know where you stand, all term",
    body: "Scan once and you are marked in. Your attendance for every course is visible the whole term, so a low score is something you see in week four, not a shock when results come out.",
  },
  {
    tag: "Lecturers",
    title: "Take the roll without stopping the lecture",
    body: "Start a session, show the code, keep teaching. The screen tells you how many of your students are in the room, and late arrivals land in their own column.",
  },
  {
    tag: "Administrators",
    title: "See the whole university at a glance",
    body: "Every course, every level, every session in one place. Spot a class where attendance has fallen before the exam board does, and ask about it while there is still time.",
  },
  {
    tag: "Super admins",
    title: "Keep the register honest",
    body: "Set up the session, the departments and the courses. When a record is challenged, the full history of who changed what, and why, is right there to show.",
  },
];

const reports = [
  {
    title: "Course register",
    body: "Every student in a course, every week, present or not.",
    format: "Spreadsheet",
  },
  {
    title: "Department summary",
    body: "Attendance by course and by level, ready for the board.",
    format: "Spreadsheet",
  },
  {
    title: "At-risk list",
    body: "Everyone sitting below the 75% line this term, named.",
    format: "Spreadsheet · PDF",
  },
  {
    title: "Session log",
    body: "Codes issued, who scanned, who arrived late.",
    format: "Spreadsheet",
  },
];

const questions = [
  {
    q: "Do students and staff sign in the same way?",
    a: "Yes. Students, lecturers, administrators and super admins all use one sign-in form. The system recognises your account and takes you to the right place, so nobody has to pick a role or remember a second password.",
  },
  {
    q: "What if a student forgets their phone?",
    a: "The lecturer can mark them present by hand during the session, with a short note explaining why. That change is saved with the lecturer's name, so it can always be checked later.",
  },
  {
    q: "Can a code be shared with someone who is not in the hall?",
    a: "Codes change every minute and only work for the course the student is registered in. A code sent to a friend after the fact has already expired by the time it arrives.",
  },
  {
    q: "How is attendance worked out?",
    a: "Each lecture counts as one session. A student's score is the number of sessions they attended divided by the number of sessions held, and anything below 75% is flagged automatically.",
  },
  {
    q: "Can a wrong record be corrected?",
    a: "Yes. A student files a correction request, and the lecturer who taught the course approves or declines it. Both the request and the decision are kept, with a reason and a date.",
  },
  {
    q: "Do I need a new account each session?",
    a: "No. Your account stays with you for as long as you are at the university. A new academic session simply starts a fresh set of registers.",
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

function HeroPanel() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-2xl bg-accent/5 blur-2xl" />

      {/* Main session card */}
      <div className="panel overflow-hidden shadow-[0_30px_60px_-30px_rgba(6,74,36,0.25)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-mint animate-pulse-dot" />
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink">
              Lecture in progress
            </span>
          </span>
          <span className="font-mono text-[0.6875rem] text-faint num">
            Mon 10:00
          </span>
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
              <span className="text-xs text-faint num">
                of 213 registered
              </span>
            </div>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-[2.5rem] font-semibold leading-none tracking-tight num">
                187
              </span>
              <span className="text-sm text-mint num">87.8%</span>
            </p>
            <div
              className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line"
              role="img"
              aria-label="187 of 213 students have checked in"
            >
              <div className="h-full w-[87.8%] rounded-full bg-gradient-to-r from-accent-bright to-accent" />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
              {[
                ["On time", "164"],
                ["Late", "23"],
                ["Absent", "26"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow">{label}</dt>
                  <dd className="mt-1.5 text-base font-medium num">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line bg-bg-soft px-5 py-4">
          <div>
            <p className="eyebrow">Today's code</p>
            <p className="mt-1.5 font-mono text-lg font-medium tracking-[0.22em] text-accent">
              K3M-8QP
            </p>
          </div>
          <div className="text-right">
            <p className="eyebrow">Changes in</p>
            <p className="mt-1.5 font-mono text-lg font-medium tracking-tight num">
              00:42
            </p>
          </div>
        </div>
      </div>

      {/* Floating card: new check-in */}
      <div className="animate-float-a absolute right-[calc(100%+2rem)] top-10 hidden w-[15rem] xl:block">
        <div className="panel bg-white/95 px-4 py-3.5 shadow-[0_18px_36px_-20px_rgba(6,74,36,0.3)] backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-mint/15 text-mint">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8.5l3.2 3L13 4.8" />
              </svg>
            </span>
            <p className="text-sm font-medium">Aisha Bello checked in</p>
          </div>
          <p className="mt-1.5 pl-8 text-xs text-faint">
            Student · 10:02 · on time
          </p>
        </div>
      </div>

      {/* Floating card: attendance figure */}
      <div className="animate-float-b absolute left-[calc(100%+2rem)] top-24 hidden w-[11.5rem] xl:block">
        <div className="panel bg-white/95 px-4 py-3.5 shadow-[0_18px_36px_-20px_rgba(6,74,36,0.3)] backdrop-blur">
          <p className="eyebrow">Term average</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight num">
            91.4%
          </p>
          <p className="mt-1 text-xs text-faint">Across all your courses</p>
        </div>
      </div>

      {/* Floating card: below the line */}
      <div className="animate-drift absolute left-[calc(100%+2rem)] bottom-8 hidden w-[13rem] xl:block">
        <div className="panel border-accent/25 bg-white/95 px-4 py-3.5 shadow-[0_18px_36px_-20px_rgba(6,74,36,0.3)] backdrop-blur">
          <p className="eyebrow text-accent">Needs attention</p>
          <p className="mt-1.5 text-sm font-medium">
            MTH 202 is at 68.2%
          </p>
          <p className="mt-1 text-xs text-faint">Below the 75% line</p>
        </div>
      </div>
    </div>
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
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-line">
          <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />
          <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10" />

          <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-28 lg:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3.5 py-1.5">
                <span className="size-1.5 rounded-full bg-accent" />
                <span className="text-xs text-muted">
                  2026/2027 session is open for registration
                </span>
              </div>

              <h1 className="animate-rise mt-7 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.75rem]" style={{ animationDelay: "80ms" }}>
                Attendance that{" "}
                <span className="text-accent">holds up</span>, lecture after lecture.
              </h1>

              <p className="animate-rise mx-auto mt-6 max-w-[38rem] text-base leading-relaxed text-muted sm:text-lg" style={{ animationDelay: "160ms" }}>
                One register for the whole university. Students scan once, lecturers
                keep teaching, and every lecture is counted honestly and kept safe.
              </p>

              <div className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
                <Link href="/signup" className="btn btn-light w-full sm:w-auto">
                  Create your account
                  <Arrow />
                </Link>
                <Link href="/login" className="btn btn-outline w-full sm:w-auto">
                  Sign in
                </Link>
              </div>

              <p className="animate-rise mt-4 text-xs text-faint" style={{ animationDelay: "300ms" }}>
                Free for Fountain University students and staff.
              </p>
            </div>

            <div className="animate-rise mx-auto mt-14 max-w-md sm:mt-16" style={{ animationDelay: "340ms" }}>
              <HeroPanel />
            </div>
          </div>
        </section>

        {/* Figures */}
        <section aria-label="Attendance at a glance" className="border-b border-line bg-bg-soft">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 sm:px-8 lg:grid-cols-4">
            {[
              ["8,412", "Students on register"],
              ["214", "Courses this session"],
              ["1,206", "Lectures logged"],
              ["96.4%", "Average attendance"],
            ].map(([value, label], index) => (
              <Reveal key={label} delay={index * 60}>
                <div className="lg:border-l lg:border-line lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                  <p className="text-3xl font-semibold tracking-tight num sm:text-4xl">
                    {value}
                  </p>
                  <p className="mt-2 text-sm text-muted">{label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-4">
                <p className="eyebrow">How it works</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                  One lecture, four simple moves.
                </h2>
                <p className="mt-4 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">
                  Everything happens while the lecture is running, from the first
                  minute to the moment the doors close. Nothing is filled in later
                  from memory.
                </p>
              </Reveal>
              <ol className="lg:col-span-8">
                {steps.map((step, index) => (
                  <Reveal key={step.n} delay={index * 70}>
                    <li className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:gap-x-8">
                      <span className="font-mono text-sm text-accent num">{step.n}</span>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section id="who" className="scroll-mt-24 border-b border-line bg-bg-soft">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow">Who it's for</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                  Everyone works from the same register.
                </h2>
                <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">
                  Students, lecturers, administrators and super admins all see the same
                  attendance, so there is only ever one version of the truth.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {people.map((person, index) => (
                <Reveal key={person.tag} delay={index * 60}>
                  <article className="panel h-full p-6 transition-colors hover:border-line-soft sm:p-7">
                    <p className="eyebrow text-accent">{person.tag}</p>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight">
                      {person.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                      {person.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* The record */}
        <section id="record" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">The record</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                Nothing is changed quietly.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">
                An attendance record is only worth what it can defend. Every change
                carries a name and a reason, and every lecture keeps the time its code
                was shown and who was in the room.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Corrections approved by the lecturer who taught the course",
                  "Declined requests answered with a written reason, not silence",
                  "Reports marked with the lecture and the day they were pulled",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-muted">
                    <Check />
                    <span className="max-w-[52ch]">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={80}>
              <div className="panel overflow-hidden">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <span className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-accent" />
                    <span className="eyebrow text-ink">Recent changes</span>
                  </span>
                  <span className="font-mono text-xs text-faint">4 Nov 2026</span>
                </div>
                <ul className="divide-y divide-line">
                  {[
                    ["10:42", "Approved a correction", "Dr. A. Ogunleye", "CSC 304 · marked present instead of late"],
                    ["10:41", "Requested a correction", "T. Adebayo", "Clinic letter attached, two pages"],
                    ["10:00", "Started the lecture", "Dr. A. Ogunleye", "Hall B · code K3M-8QP"],
                  ].map(([time, action, actor, detail]) => (
                    <li key={`${time}-${actor}`} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-5 py-4">
                      <span className="pt-0.5 font-mono text-xs text-faint num">
                        {time}
                      </span>
                      <div>
                        <p className="text-sm font-medium">
                          {action}{" "}
                          <span className="font-normal text-muted">· {actor}</span>
                        </p>
                        <p className="mt-0.5 text-sm text-faint">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line px-5 py-3">
                  <p className="font-mono text-xs text-faint">
                    3 of 1,284 changes shown
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Reports */}
        <section id="reports" className="scroll-mt-24 border-b border-line bg-bg-soft">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Reports</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                The end-of-term pack, already built.
              </h2>
              <p className="mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted">
                Pull a course, a level or a whole department whenever you need it.
                Everyone below the 75% line is flagged for you, so nobody has to count
                by hand.
              </p>
            </Reveal>
            <div className="lg:col-span-7">
              <div className="border-y border-line">
                {reports.map((report, index) => (
                  <Reveal key={report.title} delay={index * 60}>
                    <div className="flex items-start justify-between gap-6 border-t border-line py-5 first:border-t-0">
                      <div>
                        <p className="font-medium">{report.title}</p>
                        <p className="mt-1 text-sm text-muted">{report.body}</p>
                      </div>
                      <span className="whitespace-nowrap rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-faint">
                        {report.format}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* One sign-in */}
        <section id="signin" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal>
              <div className="panel overflow-hidden">
                <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:p-12">
                  <div>
                    <p className="eyebrow">Sign in and sign up</p>
                    <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                      One door for everyone.
                    </h2>
                    <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">
                      Students, lecturers, administrators and super admins use the same
                      sign-in form. There are no role switches to remember: the site
                      recognises your account and opens the right place for you.
                    </p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <Link href="/login" className="btn btn-light">
                        Sign in
                        <Arrow />
                      </Link>
                      <Link href="/signup" className="btn btn-outline">
                        Create an account
                      </Link>
                    </div>
                    <p className="mt-4 text-xs text-faint">
                      New students sign up with their matric number and university email.
                    </p>
                  </div>

                  <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                    <p className="eyebrow">Works for</p>
                    <ul className="mt-4 space-y-3">
                      {[
                        "Students",
                        "Lecturers",
                        "Administrators",
                        "Super admins",
                      ].map((role) => (
                        <li key={role} className="flex items-center gap-3 text-[0.9375rem]">
                          <Check />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-line pt-4">
                      <p className="text-xs leading-relaxed text-faint">
                        Checking in to a lecture instead?{" "}
                        <Link
                          href="/check-in"
                          className="text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
                        >
                          Go to check-in
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className="scroll-mt-24 border-b border-line bg-bg-soft">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">Questions</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                The things people ask first.
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">
                Still unsure about something? The attendance office is a message away.
              </p>
              <a
                href="mailto:attendance@fuo.edu.ng"
                className="mt-5 inline-flex items-center gap-2 text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
              >
                attendance@fuo.edu.ng
                <Arrow className="size-3.5" />
              </a>
            </Reveal>

            <div className="lg:col-span-8">
              {questions.map((item, index) => (
                <Reveal key={item.q} delay={index * 50}>
                  <details className="group border-t border-line first:border-t-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                      <span className="text-[0.9375rem] font-medium">{item.q}</span>
                      <span
                        aria-hidden="true"
                        className="grid size-6 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-200 group-open:rotate-45"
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
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel px-6 py-12 sm:px-12 sm:py-16">
              <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
                <div>
                  <p className="eyebrow text-accent">Ready when you are</p>
                  <h2 className="mt-4 max-w-[22ch] text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
                    Start the term with a register that already holds up.
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">
                    Set up your account once. From the first lecture, the roll takes
                    care of itself.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Link href="/signup" className="btn btn-gold">
                    Create your account
                    <Arrow />
                  </Link>
                  <Link href="/login" className="btn btn-outline">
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
