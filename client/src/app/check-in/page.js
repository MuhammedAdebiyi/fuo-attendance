import AuthShell from "@/components/AuthShell";
import { CheckInForm } from "@/components/AuthForm";

export const metadata = {
  title: "Check in to a lecture — FUO Attendance",
  description:
    "Enter the code shown at the front of the hall to mark yourself present.",
};

export default function CheckInPage() {
  return (
    <AuthShell
      asideTitle="One code, one scan, you are in."
      asideBody="The code on the screen is the one that counts. It changes every minute, so nobody can pass it on to a friend who is not in the room."
      points={[
        "The first ten minutes count as on time.",
        "The next twenty minutes count as late.",
        "After that, only your lecturer can mark you in.",
      ]}
    >
      <CheckInForm />
    </AuthShell>
  );
}
