import DashboardShell from "@/components/DashboardShell";

export const metadata = {
  title: "Student dashboard — FUO Attendance",
  description: "Your classes, scan-in and attendance percentages.",
};

function Placeholder({ eyebrow, title, body }) {
  return (
    <div className="panel px-6 py-5">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-lg font-extrabold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}

export default function StudentDashboard() {
  return (
    <DashboardShell
      role="student"
      title="Your register"
      subtitle="One honest record of every lecture you attend. Scan the code your lecturer projects and your percentage updates as the term runs."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Placeholder
          eyebrow="Scan in"
          title="Your classes"
          body="Every class you're on the roster for appears here. Tap in when your lecturer starts a session — you have to be in the hall."
        />
        <Placeholder
          eyebrow="Percentages"
          title="Course attendance"
          body="Live present/late/absent totals per course, with the 75% line flagged before it becomes a problem."
        />
        <Placeholder
          eyebrow="Corrections"
          title="Something wrong?"
          body="If a scan didn't land, send a correction request with a reason and the office reviews it."
        />
      </div>
    </DashboardShell>
  );
}
