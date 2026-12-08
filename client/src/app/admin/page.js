import DashboardShell from "@/components/DashboardShell";

export const metadata = {
  title: "Admin dashboard — FUO Attendance",
  description: "Manage departments, accounts, corrections and reports.",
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

export default function AdminDashboard() {
  return (
    <DashboardShell
      role="admin"
      title="Administration"
      subtitle="The attendance office's desk: people, courses, corrections and the numbers the university actually asks for."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Placeholder
          eyebrow="People"
          title="Accounts"
          body="Provision lecturers and students, fix details, suspend what needs suspending."
        />
        <Placeholder
          eyebrow="Requests"
          title="Corrections"
          body="Review correction requests with the student's reason and the lecturer's record side by side."
        />
        <Placeholder
          eyebrow="Security"
          title="Rejected scans"
          body="Attempts from outside the hall never touch a lecturer's roster — they land here for review instead."
        />
        <Placeholder
          eyebrow="Reports"
          title="Exports"
          body="Per course, per lecturer, per week — attendance pulled into Excel when the office needs paper."
        />
        <Placeholder
          eyebrow="Structure"
          title="Departments & courses"
          body="Keep the academic structure tidy so classes and rosters attach to the right places."
        />
        <Placeholder
          eyebrow="Audit"
          title="Who changed what"
          body="Every manual attendance change is logged with a name and a timestamp."
        />
      </div>
    </DashboardShell>
  );
}
