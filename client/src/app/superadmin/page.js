import DashboardShell from "@/components/DashboardShell";

export const metadata = {
  title: "Super admin — FUO Attendance",
  description: "Academic sessions, administrators and the full audit trail.",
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

export default function SuperAdminDashboard() {
  return (
    <DashboardShell
      role="superadmin"
      title="Control room"
      subtitle="Everything above the attendance office: the session calendar, the admins themselves, and the trail nobody can quietly edit."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Placeholder
          eyebrow="Calendar"
          title="Academic sessions"
          body="Open and close sessions and semesters. A new session starts every register fresh."
        />
        <Placeholder
          eyebrow="People"
          title="Administrators"
          body="Create admin accounts and decide which departments each one owns."
        />
        <Placeholder
          eyebrow="Trail"
          title="Audit log"
          body="Every attendance change, correction approval and account action — append-only, always attributable."
        />
      </div>
    </DashboardShell>
  );
}
