"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Arrow from "./Arrow";
import { api, roleHome } from "@/lib/api";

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
  const router = useRouter();
  const [values, setValues] = useState({ id: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  function update(key) {
    return (event) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setNotice(null);
    };
  }

  async function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!values.id.trim()) next.id = "Enter your email or matric number.";
    if (!values.password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    setNotice(null);
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: { identifier: values.id.trim(), password: values.password },
      });
      router.push(roleHome(data.user.role));
      router.refresh();
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length) setErrors(err.fields);
      else setNotice({ kind: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1 className="font-anton text-[2.5rem] uppercase leading-[1.05] tracking-tight">
        Sign in
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Students, lecturers, administrators and super admins all sign in here.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="login-id" className="mb-2 block text-sm font-bold">
            Email or matric number
          </label>
          <input
            id="login-id"
            name="id"
            type="text"
            autoComplete="username"
            placeholder="you@example.com or FUO/22/1234"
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
            <label htmlFor="login-password" className="block text-sm font-bold">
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
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-[#171717]/15 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide text-muted transition-colors hover:border-[#171717]/40 hover:text-ink"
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
          className={`mt-6 rounded-xl border-2 border-[#171717] px-4 py-3 text-sm leading-relaxed shadow-[4px_5px_0_#171717] ${
            notice.kind === "error"
              ? "bg-[#fdeaea] text-[#b42318]"
              : "bg-accent-soft text-accent-hover"
          }`}
        >
          {notice.text}
        </div>
      )}

      <button type="submit" disabled={busy} className="btn btn-light mt-6 w-full">
        {busy ? "Signing in…" : "Sign in"}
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
  const router = useRouter();
  const [values, setValues] = useState({
    name: "",
    email: "",
    matric: "",
    department: "",
    password: "",
  });
  const [role, setRole] = useState("student");
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  function update(key) {
    return (event) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setNotice(null);
    };
  }

  async function onSubmit(event) {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 3) next.name = "Enter your full name as it appears on your record.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Enter a valid email address.";
    if (role === "student" && !/^[A-Za-z0-9/]{6,}$/.test(values.matric.trim()))
      next.matric = "Enter your matric number, for example FUO/22/1234.";
    if (!values.department) next.department = "Choose your department.";
    if (values.password.length < 8)
      next.password = "Use at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    setNotice(null);
    try {
      const body = {
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        role,
        department: values.department,
      };
      if (role === "student") body.matric = values.matric.trim();
      const data = await api("/auth/signup", { method: "POST", body });
      router.push(roleHome(data.user.role));
      router.refresh();
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length) setErrors(err.fields);
      else setNotice({ kind: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1 className="font-anton text-[2.5rem] uppercase leading-[1.05] tracking-tight">
        Create your account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Students and lecturers of Fountain University can sign up with a
        university email or any personal email you actually check.
        Administrators are set up by the attendance office.
      </p>

      <div className="mt-6">
        <p className="mb-2 text-sm font-bold">Signing up as</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: "student", label: "Student" },
            { value: "lecturer", label: "Lecturer" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRole(option.value)}
              aria-pressed={role === option.value}
              className={`rounded-full border-2 border-[#171717] px-4 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-150 ${
                role === option.value
                  ? "bg-accent text-white shadow-[3px_4px_0_#171717]"
                  : "bg-white text-muted hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <ErrorText>{errors.role}</ErrorText>
      </div>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="signup-name" className="mb-2 block text-sm font-bold">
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
          <label htmlFor="signup-email" className="mb-2 block text-sm font-bold">
            Email address
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputBase}
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
          />
          <ErrorText>{errors.email}</ErrorText>
        </div>

        <div className={`grid gap-5 ${role === "student" ? "sm:grid-cols-2" : ""}`}>
          {role === "student" && (
            <div>
              <label htmlFor="signup-matric" className="mb-2 block text-sm font-bold">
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
          )}
          <div>
            <label htmlFor="signup-dept" className="mb-2 block text-sm font-bold">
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
          <label htmlFor="signup-password" className="mb-2 block text-sm font-bold">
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
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-[#171717]/15 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide text-muted transition-colors hover:border-[#171717]/40 hover:text-ink"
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
          className={`mt-6 rounded-xl border-2 border-[#171717] px-4 py-3 text-sm leading-relaxed shadow-[4px_5px_0_#171717] ${
            notice.kind === "error"
              ? "bg-[#fdeaea] text-[#b42318]"
              : "bg-accent-soft text-accent-hover"
          }`}
        >
          {notice.text}
        </div>
      )}

      <button type="submit" disabled={busy} className="btn btn-light mt-6 w-full">
        {busy ? "Creating your account…" : "Create account"}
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
