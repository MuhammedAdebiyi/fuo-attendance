"use client";

import { useState } from "react";
import Link from "next/link";
import Arrow from "./Arrow";

const inputBase =
  "field";

function ErrorText({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs text-[#b42318]">
      {children}
    </p>
  );
}

export function LoginForm() {
  const [values, setValues] = useState({ id: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState(null);

  function update(key) {
    return (event) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setNotice(null);
    };
  }

  function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!values.id.trim()) next.id = "Enter your email or matric number.";
    if (!values.password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setNotice({
      kind: "info",
      text: "Sign-in is not connected in this build yet. Your details were not sent anywhere.",
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1 className="text-[1.75rem] font-semibold tracking-[-0.02em]">
        Sign in
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Students, lecturers, administrators and super admins all sign in here.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="login-id" className="mb-2 block text-sm font-medium">
            Email or matric number
          </label>
          <input
            id="login-id"
            name="id"
            type="text"
            autoComplete="username"
            placeholder="you@fuo.edu.ng"
            className={inputBase}
            value={values.id}
            onChange={update("id")}
            aria-invalid={Boolean(errors.id)}
            aria-describedby={errors.id ? "login-id-error" : undefined}
          />
          <div id="login-id-error">
            <ErrorText>{errors.id}</ErrorText>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="login-password" className="block text-sm font-medium">
              Password
            </label>
            <a href="mailto:attendance@fuo.edu.ng" className="text-xs text-muted hover:text-ink">
              Forgot it?
            </a>
          </div>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Your password"
              className={`${inputBase} pr-16`}
              value={values.password}
              onChange={update("password")}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-muted transition-colors hover:text-ink"
              aria-pressed={show}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
          <div id="login-password-error">
            <ErrorText>{errors.password}</ErrorText>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-muted">
          <input
            type="checkbox"
            className="size-4 rounded border-line bg-white accent-[#0b7a3b]"
          />
          Keep me signed in on this device
        </label>
      </div>

      {notice && (
        <div
          role="status"
          className="mt-6 rounded-[10px] border border-accent/25 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-accent-hover"
        >
          {notice.text}
        </div>
      )}

      <button type="submit" className="btn btn-light mt-6 w-full">
        Sign in
        <Arrow />
      </button>

      <p className="mt-6 text-sm text-muted">
        Don&apos;t have an account yet?{" "}
        <Link href="/signup" className="text-ink underline decoration-line underline-offset-4 hover:decoration-gold">
          Create one
        </Link>
        .
      </p>
    </form>
  );
}

const departments = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biological Sciences",
  "Accounting",
  "Business Administration",
  "Economics",
  "Mass Communication",
  "Law",
  "Medicine and Surgery",
  "Nursing",
  "Microbiology",
  "Biochemistry",
  "Political Science",
  "Sociology",
  "English Language",
  "Islamic Studies",
];

export function SignupForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    matric: "",
    department: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState(null);

  function update(key) {
    return (event) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setNotice(null);
    };
  }

  function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 3) next.name = "Enter your full name as it appears on your record.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Enter a valid email address.";
    if (!/^[A-Za-z0-9/]{6,}$/.test(values.matric.trim()))
      next.matric = "Enter your matric number, for example FUO/22/1234.";
    if (!values.department) next.department = "Choose your department.";
    if (values.password.length < 8)
      next.password = "Use at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setNotice({
      kind: "info",
      text: "Account creation is not connected in this build yet. Your details were not sent anywhere.",
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1 className="text-[1.75rem] font-semibold tracking-[-0.02em]">
        Create your account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        For students of Fountain University. Lecturers, administrators and super
        admins receive their accounts from the attendance office.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="signup-name" className="mb-2 block text-sm font-medium">
            Full name
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            placeholder="Aisha Bello"
            className={inputBase}
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
          />
          <ErrorText>{errors.name}</ErrorText>
        </div>

        <div>
          <label htmlFor="signup-email" className="mb-2 block text-sm font-medium">
            University email
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@fuo.edu.ng"
            className={inputBase}
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
          />
          <ErrorText>{errors.email}</ErrorText>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-matric" className="mb-2 block text-sm font-medium">
              Matric number
            </label>
            <input
              id="signup-matric"
              type="text"
              placeholder="FUO/22/1234"
              className={inputBase}
              value={values.matric}
              onChange={update("matric")}
              aria-invalid={Boolean(errors.matric)}
            />
            <ErrorText>{errors.matric}</ErrorText>
          </div>
          <div>
            <label htmlFor="signup-dept" className="mb-2 block text-sm font-medium">
              Department
            </label>
            <select
              id="signup-dept"
              className={`${inputBase} appearance-none bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%239dab9f' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")",
              }}
              value={values.department}
              onChange={update("department")}
              aria-invalid={Boolean(errors.department)}
            >
              <option value="">Select</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <ErrorText>{errors.department}</ErrorText>
          </div>
        </div>

        <div>
          <label htmlFor="signup-password" className="mb-2 block text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              className={`${inputBase} pr-16`}
              value={values.password}
              onChange={update("password")}
              aria-invalid={Boolean(errors.password)}
            />
            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-muted transition-colors hover:text-ink"
              aria-pressed={show}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
          <ErrorText>{errors.password}</ErrorText>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className="mt-6 rounded-[10px] border border-accent/25 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-accent-hover"
        >
          {notice.text}
        </div>
      )}

      <button type="submit" className="btn btn-light mt-6 w-full">
        Create account
        <Arrow />
      </button>

      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-ink underline decoration-line underline-offset-4 hover:decoration-gold">
          Sign in
        </Link>
        .
      </p>
    </form>
  );
}

export function CheckInForm() {
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  function onSubmit(event) {
    event.preventDefault();
    const cleaned = code.replace(/[\s-]/g, "").toUpperCase();
    if (cleaned.length !== 6) {
      setError("A lecture code has six letters and numbers, for example K3M8QP.");
      setNotice(null);
      return;
    }
    setError(null);
    setNotice(
      "Check-in is not connected in this build yet. Nothing was sent to your lecturer.",
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1 className="text-[1.75rem] font-semibold tracking-[-0.02em]">
        Check in to a lecture
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Type the code shown on the screen at the front of the hall. It changes every
        minute, so do it while your lecturer is still talking.
      </p>

      <div className="mt-8">
        <label htmlFor="checkin-code" className="mb-2 block text-sm font-medium">
          Lecture code
        </label>
        <input
          id="checkin-code"
          type="text"
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          maxLength={7}
          placeholder="K3M-8QP"
          className={`${inputBase} h-14 text-center font-mono text-xl tracking-[0.28em] uppercase`}
          value={code}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase());
            setError(null);
            setNotice(null);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "checkin-error" : "checkin-help"}
        />
        {error ? (
          <p id="checkin-error" role="alert" className="mt-2 text-xs text-[#b42318]">
            {error}
          </p>
        ) : (
          <p id="checkin-help" className="mt-2 text-xs text-faint">
            Six characters, shown on the projector.
          </p>
        )}
      </div>

      {notice && (
        <div
          role="status"
          className="mt-6 rounded-[10px] border border-accent/25 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-accent-hover"
        >
          {notice}
        </div>
      )}

      <button type="submit" className="btn btn-light mt-6 w-full">
        Mark me present
        <Arrow />
      </button>

      <div className="mt-8 border-t border-line pt-6">
        <p className="text-sm leading-relaxed text-muted">
          You need to be signed in for the lecture to be recorded against your name.
        </p>
        <Link
          href="/login"
          className="mt-3 inline-flex text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
        >
          Sign in first
        </Link>
      </div>
    </form>
  );
}
