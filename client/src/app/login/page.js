import AuthShell from "@/components/AuthShell";
import { LoginForm } from "@/components/AuthForm";

export const metadata = {
  title: "Sign in — FUO Attendance",
  description:
    "One sign-in for students, lecturers, administrators and super admins at Fountain University.",
};

export default function LoginPage() {
  return (
    <AuthShell
      asideTitle="One sign-in, and the right page opens."
      asideBody="You do not choose a role. The register reads your account and takes you to your courses, your lectures or the whole university, depending on who you are."
      points={[
        "Students land on their courses and attendance.",
        "Lecturers land on today's lecture and the code.",
        "Administrators and super admins land on the university overview.",
      ]}
    >
      <LoginForm />
    </AuthShell>
  );
}
