import DashboardShell from "@/components/DashboardShell";

export const metadata = {
  title: "Lecturer dashboard — FUO Attendance",
  description: "Create classes, upload rosters, start attendance sessions.",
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

export default function LecturerDashboard() {
  return (
    <DashboardShell
      role="lecturer"
      title="Your classes"
      subtitle="Create a class, upload the students who take it, then start attendance when you get to the hall — the QR runs itself from there."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Placeholder
          eyebrow="Step 1"
          title="Create a class"
          body="Set up each course you teach with its hall and level. Your classes live here for the whole session."
        />
        <Placeholder
          eyebrow="Step 2"
          body="Upload a file of student names and matric numbers. That becomes the official roster — only those matrics can be marked."
          title="Upload the roster"
        />
        <Placeholder
          eyebrow="Step 3"
          title="Start attendance"
          body="Name the session (e.g. “Week 1 attendance”), the date fills itself in, and the rotating QR appears for the hall."
        />
      </div>
    </DashboardShell>
  );
}
