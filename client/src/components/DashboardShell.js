"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Mark from "./Mark";
import Arrow from "./Arrow";
import { api, roleHome } from "@/lib/api";

const ROLE_LABEL = {
  student: "Student",
  lecturer: "Lecturer",
  admin: "Admin",
  superadmin: "Super admin",
};

export default function DashboardShell({ role, title, subtitle, children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(null);

  useEffect(() => {
    let alive = true;
    api("/auth/me")
      .then((data) => {
        if (!alive) return;
        if (data.user.role !== role) {
          router.replace(roleHome(data.user.role));
          return;
        }
        setUser(data.user);
      })
      .catch((err) => {
        if (!alive) return;
        if (err.status === 401) router.replace("/login");
        else setFailed(err.message);
      });
    return () => {
      alive = false;
    };
  }, [role, router]);

  async function signOut() {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch {
      /* cookies cleared server-side anyway */
    }
    router.replace("/login");
  }

  if (failed) {
    return (
      <div className="grid min-h-dvh place-items-center px-5 text-center">
        <div>
          <p className="eyebrow">Connection</p>
          <h1 className="mt-3 font-anton text-4xl uppercase">{failed}</h1>
          <Link href="/" className="btn btn-outline mt-6 inline-flex">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <p className="animate-pulse text-sm font-bold uppercase tracking-widest text-muted">
          Checking your session…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <header className="glass-bar sticky top-0 z-40">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" aria-label="FUO Attendance home" className="shrink-0">
            <Mark />
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border-2 border-[#171717] bg-white px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-widest sm:block">
              {ROLE_LABEL[role]}
            </span>
            <span className="hidden max-w-[16rem] truncate text-xs text-muted lg:block">
              {user.name} · {user.email}
            </span>
            <button
              type="button"
              onClick={signOut}
              className="btn btn-outline h-9 px-4 text-xs"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
        <p className="eyebrow">{ROLE_LABEL[role]} dashboard</p>
        <h1 className="mt-3 font-anton text-5xl uppercase leading-[1.02] tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted">
          {subtitle}
        </p>
        <div className="mt-10">{children}</div>
      </main>

      <footer className="border-t-2 border-[#171717]/10 py-6">
        <p className="mx-auto max-w-6xl px-5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-faint sm:px-8">
          Fountain University · Attendance office
        </p>
      </footer>
    </div>
  );
}
