"use client";

import { useState } from "react";
import Link from "next/link";
import { useMediChannel } from "@/context/MediChannelContext";
import { ROLE_META, ROLES } from "@/data/mockData";
import BookingModal from "@/components/BookingModal";
import {
  IconArrowRight,
  IconBuilding,
  IconCalendar,
  IconCheckCircle,
  IconClock,
  IconHeartPulse,
  IconListOrdered,
  IconMegaphone,
  IconMessage,
  IconPulse,
  IconSearch,
  IconShield,
  IconStar,
  IconStethoscope,
} from "@/components/Icons";

export default function HomePage() {
  const {
    sessions,
    doctors,
    specialisations,
    notices,
    feedbackList,
    switchRole,
    toast,
    setToast,
  } = useMediChannel();

  const [query, setQuery] = useState("");
  const [activeSpec, setActiveSpec] = useState("ALL");
  const [bookingSessionId, setBookingSessionId] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const activeSessions = sessions.filter((s) => s.status === "ACTIVE");

  const filteredSessions = sessions.filter((ses) => {
    const matchesSpec =
      activeSpec === "ALL" || ses.specialisation === activeSpec;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      ses.doctorName.toLowerCase().includes(q) ||
      ses.specialisation.toLowerCase().includes(q) ||
      ses.roomCode.toLowerCase().includes(q) ||
      ses.roomName.toLowerCase().includes(q);
    return matchesSpec && matchesQuery;
  });

  const openBookingFor = (sessionId = null) => {
    setBookingSessionId(sessionId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
              <IconPulse className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                MediChannel
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
                Central Care
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#sessions" className="hover:text-teal-700 transition">
              Channelling
            </a>
            <Link href="/queue" className="hover:text-teal-700 transition">
              Live Queue
            </Link>
            <Link href="/doctors" className="hover:text-teal-700 transition">
              Doctors
            </Link>
            <Link href="/chat" className="hover:text-teal-700 transition">
              Online Consult
            </Link>
            <a href="#notices" className="hover:text-teal-700 transition">
              Notices
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-teal-800 transition"
            >
              <span>Portal</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white clinical-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  {activeSessions.length} Clinics Live Now • Real-Time Token Tracking
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Hospital Channelling &amp;{" "}
                <span className="text-teal-700">Live Queue Care</span>,
                Synchronized.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Reserve specialist channelling tokens in seconds, monitor live
                consultation room queues from anywhere, and consult doctors over
                encrypted real-time clinical chat.
              </p>

              {/* Search Bar */}
              <div className="flex flex-col sm:flex-row gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative flex-1">
                  <IconSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search doctor, specialisation, or room (e.g. Cardiology, RM-101)..."
                    className="w-full rounded-xl bg-transparent pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => openBookingFor(filteredSessions[0]?.id || null)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition shrink-0"
                >
                  <span>Book Appointment</span>
                  <IconArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust / Capability Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  { label: "Active Consultants", value: `${doctors.length} Specialists` },
                  { label: "Avg Queue Wait", value: "~14 mins" },
                  { label: "Tele-Consult", value: "Live Chat Ready" },
                  { label: "Role Portals", value: "4 Dedicated Views" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <p className="text-[11px] font-medium text-slate-500">
                      {stat.label}
                    </p>
                    <p className="text-sm font-bold text-slate-900 tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Live Clinic Pulse Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-900 px-5 py-4 text-white">
                  <div className="flex items-center gap-2.5">
                    <IconHeartPulse className="w-5 h-5 text-teal-400" />
                    <div>
                      <p className="text-sm font-bold">Live Clinic Queue Board</p>
                      <p className="text-[11px] text-slate-300">
                        Synchronized across consultation rooms
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/queue"
                    className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-teal-200 hover:bg-white/20 transition"
                  >
                    Full Board
                  </Link>
                </div>

                <div className="divide-y divide-slate-100">
                  {activeSessions.map((ses) => (
                    <div
                      key={ses.id}
                      className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-slate-50/70 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-teal-50 border border-teal-200 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-800">
                            {ses.roomCode}
                          </span>
                          <span className="truncate text-sm font-semibold text-slate-900">
                            {ses.doctorName}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {ses.specialisation} • {ses.startTime} – {ses.endTime}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-700 tabular-nums">
                          Serving #{String(ses.currentToken).padStart(2, "0")}
                        </span>
                        <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
                          {ses.bookedTokens}/{ses.maxTokens} booked
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 bg-slate-50 px-5 py-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    Already have a token reference?
                  </span>
                  <Link
                    href="/queue"
                    className="font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
                  >
                    Check Position <IconArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Channelling Sessions Section */}
      <section id="sessions" className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Doctor &amp; Session Directory
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Upcoming Channelling Sessions
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveSpec("ALL")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeSpec === "ALL"
                  ? "bg-teal-700 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-teal-300"
              }`}
            >
              All Clinics
            </button>
            {specialisations.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setActiveSpec(sp.name)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeSpec === sp.name
                    ? "bg-teal-700 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-teal-300"
                }`}
              >
                {sp.name}
              </button>
            ))}
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No channelling sessions matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveSpec("ALL");
              }}
              className="mt-3 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSessions.map((ses) => {
              const doc = doctors.find((d) => d.id === ses.doctorId);
              const pct = Math.min(
                100,
                Math.round((ses.bookedTokens / ses.maxTokens) * 100)
              );
              const remaining = ses.maxTokens - ses.bookedTokens;
              return (
                <div
                  key={ses.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md hover:border-teal-200 transition"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 border border-teal-200 text-sm font-bold text-teal-800">
                          {doc?.initials || "DR"}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">
                            {ses.doctorName}
                          </h3>
                          <p className="text-xs font-medium text-teal-700">
                            {ses.specialisation}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          ses.status === "ACTIVE"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-sky-50 text-sky-700 border border-sky-200"
                        }`}
                      >
                        {ses.status}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-500 line-clamp-2">
                      {doc?.qualification} • {doc?.slmcReg}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <IconCalendar className="w-3.5 h-3.5 text-teal-700" />
                        <span className="tabular-nums">{ses.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <IconClock className="w-3.5 h-3.5 text-teal-700" />
                        <span className="tabular-nums">
                          {ses.startTime} – {ses.endTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <IconBuilding className="w-3.5 h-3.5 text-teal-700" />
                        <span>{ses.roomCode}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <IconMessage className="w-3.5 h-3.5 text-teal-700" />
                        <span>
                          {ses.mode === "HYBRID" ? "Clinic + Chat" : "In-Person"}
                        </span>
                      </div>
                    </div>

                    {/* Capacity Bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-500">
                          Tokens: {ses.bookedTokens}/{ses.maxTokens}
                        </span>
                        <span className="font-semibold text-teal-700">
                          {remaining} slots left
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-teal-600"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] text-slate-400">Channelling Fee</p>
                      <p className="text-base font-bold text-slate-900 tabular-nums">
                        LKR {ses.fee.toLocaleString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBookingFor(ses.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
                    >
                      <span>Book Token #{ses.bookedTokens + 1}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Role-Based Portals Preview */}
      <section className="border-y border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Multi-Role Clinical Architecture
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Four Specialized Workspaces in One Portal
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Jump directly into any MediChannel role workspace to explore the
              patient booking experience, doctor queue controls, hospital operations,
              or admin governance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROLES.map((role) => {
              const meta = ROLE_META[role];
              return (
                <Link
                  key={role}
                  href="/dashboard"
                  onClick={() => switchRole(role)}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:bg-white hover:border-teal-300 hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                    >
                      {meta.short}
                    </span>
                    <IconArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 group-hover:translate-x-0.5 transition" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {meta.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {meta.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notices & Feedback */}
      <section id="notices" className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IconMegaphone className="w-5 h-5 text-teal-700" />
                <h2 className="text-xl font-bold text-slate-900">
                  Hospital Notices
                </h2>
              </div>
              <Link
                href="/notices"
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                View all notices
              </Link>
            </div>
            <div className="space-y-3">
              {notices.slice(0, 3).map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                      {n.category}
                    </span>
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      {n.publishedAt}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-slate-900">
                    {n.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {n.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IconShield className="w-5 h-5 text-teal-700" />
                <h2 className="text-xl font-bold text-slate-900">
                  Patient Feedback
                </h2>
              </div>
              <Link
                href="/notices"
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Leave feedback
              </Link>
            </div>
            <div className="space-y-3">
              {feedbackList.slice(0, 3).map((fb) => (
                <div
                  key={fb.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {fb.patientName}
                      </p>
                      <p className="text-[11px] text-teal-700 font-medium">
                        {fb.doctorName}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <IconStar
                          key={i}
                          className="w-3.5 h-3.5"
                          filled={i < fb.rating}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    &ldquo;{fb.comment}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <IconStethoscope className="w-4 h-4 text-teal-700" />
            <span className="font-semibold text-slate-700">MediChannel</span>
            <span>• Hospital Channelling &amp; Appointment Management System</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="hover:text-teal-700">
              Dashboard
            </Link>
            <Link href="/queue" className="hover:text-teal-700">
              Live Queue
            </Link>
            <Link href="/chat" className="hover:text-teal-700">
              Consult Chat
            </Link>
            <Link href="/login" className="hover:text-teal-700">
              Sign In
            </Link>
          </div>
        </div>
      </footer>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-start gap-3 rounded-2xl border border-teal-200 bg-white px-4 py-3 shadow-lg max-w-sm">
          <IconCheckCircle className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-slate-900">{toast.title}</p>
            <p className="text-xs text-slate-600">{toast.description}</p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            ✕
          </button>
        </div>
      )}

      <BookingModal
        open={bookingOpen}
        initialSessionId={bookingSessionId}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
