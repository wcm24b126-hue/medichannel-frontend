"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMediChannel } from "@/context/MediChannelContext";
import { ROLE_META, ROLES } from "@/data/mockData";
import {
  IconArrowRight,
  IconCheckCircle,
  IconLock,
  IconPulse,
  IconShield,
} from "@/components/Icons";

export default function LoginPage() {
  const router = useRouter();
  const { signInWithCredentials } = useMediChannel();

  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("CUSTOMER");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("kasun.w@medichannel.lk");
  const [password, setPassword] = useState("••••••••••••");

  const handleRolePick = (picked) => {
    setRole(picked);
    const defaultEmails = {
      CUSTOMER: "kasun.w@medichannel.lk",
      DOCTOR: "nimal.perera@medichannel.lk",
      MANAGER: "amaya.manager@medichannel.lk",
      ADMIN: "ruwan.admin@medichannel.lk",
    };
    setEmail(defaultEmails[picked]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signInWithCredentials({ email, role, name });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-slate-900 p-10 text-white relative overflow-hidden">
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
              <IconPulse className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">MediChannel</span>
          </Link>

          <h1 className="mt-12 text-3xl font-bold leading-snug">
            Unified Clinical Access for Patients, Doctors &amp; Hospital Teams.
          </h1>
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Spring Security JWT-ready authentication flow supporting role-based
            channelling, live WebSocket queue orchestration, and consultation
            messaging.
          </p>

          <div className="mt-10 space-y-3">
            {[
              "Instant appointment token reservation & clinic room assignment",
              "Live waiting queue tracker with real-time call notifications",
              "Role-scoped consoles for Customer, Doctor, Manager, and Admin",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <IconCheckCircle className="w-4.5 h-4.5 text-teal-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
          <div className="flex items-center gap-2 font-semibold text-teal-300 mb-1">
            <IconShield className="w-4 h-4" />
            <span>Role-Based Security Preview</span>
          </div>
          Select any role preset on the right to preview its authenticated portal
          immediately.
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {mode === "login" ? "Sign in to MediChannel" : "Create Patient Account"}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {mode === "login"
                  ? "Access your channelling tokens, consultations & console"
                  : "Register to book doctor channelling & online consults"}
              </p>
            </div>
            <Link
              href="/"
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              Home
            </Link>
          </div>

          {/* Auth Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 mb-5">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-lg py-2 text-xs font-semibold transition ${
                mode === "login"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setRole("CUSTOMER");
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition ${
                mode === "register"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Register
            </button>
          </div>

          {/* Role Quick Selector */}
          {mode === "login" && (
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Demo Role Preset
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRolePick(r)}
                    className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                      role === r
                        ? "border-teal-600 bg-teal-50 text-teal-800"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {ROLE_META[role]?.description}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sanduni Perera"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <IconLock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-teal-800 transition"
            >
              <span>
                {mode === "login"
                  ? `Continue as ${ROLE_META[role]?.short}`
                  : "Create Patient Account"}
              </span>
              <IconArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
