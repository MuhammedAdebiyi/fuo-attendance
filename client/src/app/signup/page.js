import AuthShell from "@/components/AuthShell";
import { SignupForm } from "@/components/AuthForm";

export const metadata = {
  title: "Create your account — FUO Attendance",
  description:
    "Create a student or lecturer account for Fountain University lecture attendance.",
};

export default function SignupPage() {
  return (
    <AuthShell
      asideTitle="Your attendance, in your own hands."
      asideBody="Once your account exists, every lecture you scan is counted for you. You can see your percentage all term, not just at the end."
      points={[
        "Scan the code at the front of the hall to be marked present.",
        "See your attendance for each course as the term runs.",
        "Ask your lecturer to correct a record if something is wrong.",
      ]}
    >
      <SignupForm />
    </AuthShell>
  );
}
