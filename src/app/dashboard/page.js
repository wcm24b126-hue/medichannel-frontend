"use client";

import Link from "next/link";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { ROLE_META } from "@/data/mockData";
import {
  IconArrowRight,
  IconBuilding,
  IconCalendar,
  IconCheckCircle,
  IconClock,
  IconListOrdered,
  IconMessage,
  IconShield,
  IconStethoscope,
  IconUsers,
} from "@/components/Icons";

export default function DashboardPage() {
  const {
    currentUser,
    appointments,
    sessions,
    queue,
    doctors,
    rooms,
    chatThreads,
    notices,
    auditLogs,
    advanceQueueSession,
  } = useMediChannel();

  const role = currentUser.role;
  const roleMeta = ROLE_META[role] || ROLE_META.CUSTOMER;

  const activeSessions = sessions.filter((s) => s.status === "ACTIVE");
  const primarySession = activeSessions[0] || sessions[0];
  const primaryQueue = queue
    .filter((q) => q.sessionId === primarySession?.id)
    .sort((a, b) => a.tokenNumber - b.tokenNumber);

  const nowServing = primaryQueue.find((q) => q.status === "IN_CONSULTATION");
  const nextCalled = primaryQueue.find((q) => q.status === "CALLED");
  const waitingCount = primaryQueue.filter((q) => q.status === "WAITING").length;

  const kpisByRole = {
    CUSTOMER: [
      { label: "Active Bookings", value: appointments.filter((a) => a.status !== "CANCELLED" && a.status !== "COMPLETED").length, hint: "Upcoming & checked-in", icon: IconCalendar },
      { label: "Current Room Token", value: `#${String(nowServing?.tokenNumber || 6).padStart(2, "0")}`, hint: `${primarySession?.roomCode} • ${primarySession?.doctorName}`, icon: IconListOrdered },
      { label: "Unread Consult Replies", value: chatThreads.reduce((sum, t) => sum + t.unreadCount, 0), hint: "Online consultation chat", icon: IconMessage },
      { label: "Available Doctors", value: doctors.filter((d) => d.status !== "OFF_DUTY").length, hint: "Ready for channelling today", icon: IconStethoscope },
    ],
    DOCTOR: [
      { label: "Active Clinics", value: activeSessions.length, hint: "Sessions running today", icon: IconStethoscope },
      { label: "Now Serving", value: `#${String(nowServing?.tokenNumber || 6).padStart(2, "0")}`, hint: nowServing?.patientName || "Ready for next", icon: IconListOrdered },
      { label: "Waiting in Queue", value: waitingCount, hint: `${primarySession?.roomCode || "RM-101"} lobby`, icon: IconClock },
      { label: "Consult Threads", value: chatThreads.length, hint: "Online patient chats", icon: IconMessage },
    ],
    MANAGER: [
      { label: "Active Sessions", value: activeSessions.length, hint: `${sessions.length} total scheduled`, icon: IconCalendar },
      { label: "Room Occupancy", value: `${rooms.filter((r) => r.status === "OCCUPIED").length}/${rooms.length}`, hint: "Clinical suites active", icon: IconBuilding },
      { label: "Today's Bookings", value: appointments.length, hint: "Across all specialisations", icon: IconUsers },
      { label: "Doctors On Roster", value: doctors.filter((d) => d.status !== "OFF_DUTY").length, hint: "In session or available", icon: IconStethoscope },
    ],
    ADMIN: [
      { label: "Total Bookings", value: appointments.length, hint: "Active & historical", icon: IconCalendar },
      { label: "Active Sessions", value: activeSessions.length, hint: "Live WebSocket rooms", icon: IconBuilding },
      { label: "Consult Threads", value: chatThreads.length, hint: "Encrypted clinical chats", icon: IconMessage },
      { label: "Audit Events", value: auditLogs.length, hint: "Immutable security stream", icon: IconShield },
    ],
  };

  const kpis = kpisByRole[role] || kpisByRole.CUSTOMER;

  return (
    <PortalShell
      title={`${roleMeta.label} Dashboard`}
      subtitle={`Signed in as ${currentUser.name} • Live hospital telemetry synchronized`}
    >
      <div className="space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    {kpi.label}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="mt-2.5 text-2xl font-extrabold text-slate-900 tabular-nums">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 truncate">{kpi.hint}</p>
              </div>
            );
          })}
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 cols: Live Queue & Appointments */}
          <div className="lg:col-span-7 space-y-6">
            {/* Queue Spotlight */}
            {primarySession && (
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-900 px-5 py-4 text-white">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                        Live Session • {primarySession.roomCode}
                      </span>
                    </div>
                    <h2 className="mt-0.5 text-base font-bold">
                      {primarySession.doctorName} ({primarySession.specialisation})
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    {(role === "DOCTOR" || role === "MANAGER" || role === "ADMIN") && (
                      <button
                        type="button"
                        onClick={() => advanceQueueSession(primarySession.id)}
                        className="rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-500 transition"
                      >
                        Call Next Token
                      </button>
                    )}
                    <Link
                      href="/queue"
                      className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20 transition"
                    >
                      Queue Board
                    </Link>
                  </div>
                </div>

                <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                    <p className="text-[11px] font-semibold uppercase text-emerald-800">
                      In Consultation
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-emerald-900 tabular-nums">
                      #{String(nowServing?.tokenNumber || primarySession.currentToken).padStart(2, "0")}
                    </p>
                    <p className="text-xs text-emerald-700 truncate">
                      {nowServing?.patientName || "No active patient"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                    <p className="text-[11px] font-semibold uppercase text-amber-800">
                      Next Called
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-amber-900 tabular-nums">
                      {nextCalled
                        ? `#${String(nextCalled.tokenNumber).padStart(2, "0")}`
                        : "—"}
                    </p>
                    <p className="text-xs text-amber-700 truncate">
                      {nextCalled?.patientName || "Awaiting call"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-[11px] font-semibold uppercase text-slate-600">
                      Waiting Lobby
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {waitingCount}
                    </p>
                    <p className="text-xs text-slate-500">
                      Est. ~{waitingCount * 9} mins queue
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Appointments */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Recent Channelling Appointments
                  </h2>
                  <p className="text-xs text-slate-500">
                    Token assignments across clinics
                  </p>
                </div>
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
                >
                  All Appointments <IconArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {appointments.slice(0, 4).map((apt) => (
                  <div
                    key={apt.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 hover:bg-slate-50/70 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-mono text-xs font-bold text-slate-800">
                        #{String(apt.tokenNumber).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {apt.doctorName}
                          <span className="ml-2 font-normal text-xs text-slate-500">
                            ({apt.patientName})
                          </span>
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {apt.reference} • {apt.date} {apt.timeSlot} • {apt.roomCode}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        apt.status === "IN_CONSULTATION"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : apt.status === "CHECKED_IN"
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : apt.status === "COMPLETED"
                          ? "bg-slate-100 text-slate-600"
                          : "bg-sky-50 text-sky-700 border border-sky-200"
                      }`}
                    >
                      {apt.status.replace("_", " ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Consult Chat, Notices, or Audit Logs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-slate-900">
                  Online Consultation Threads
                </h2>
                <Link
                  href="/chat"
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Open Chat
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {chatThreads.map((t) => {
                  const lastMsg = t.messages[t.messages.length - 1];
                  return (
                    <Link
                      key={t.id}
                      href="/chat"
                      className="block px-5 py-3.5 hover:bg-slate-50 transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              t.online ? "bg-emerald-500" : "bg-slate-300"
                            }`}
                          />
                          <span className="text-xs font-bold text-slate-900">
                            {role === "DOCTOR" ? t.patientName : t.doctorName}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-slate-400">
                          {t.appointmentRef}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-600">
                        {lastMsg?.text}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>

            {role === "ADMIN" ? (
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <h2 className="text-sm font-bold text-slate-900">
                    Recent Audit Trail
                  </h2>
                  <Link
                    href="/admin"
                    className="text-xs font-semibold text-teal-700 hover:underline"
                  >
                    Full Logs
                  </Link>
                </div>
                <div className="divide-y divide-slate-100">
                  {auditLogs.slice(0, 4).map((log) => (
                    <div key={log.id} className="px-5 py-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-semibold text-teal-800">
                          {log.action}
                        </span>
                        <span className="text-[10px] text-slate-400 tabular-nums">
                          {log.timestamp.slice(11)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-slate-600">
                        {log.actor} — {log.target}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <h2 className="text-sm font-bold text-slate-900">
                    Hospital Notices
                  </h2>
                  <Link
                    href="/notices"
                    className="text-xs font-semibold text-teal-700 hover:underline"
                  >
                    All Notices
                  </Link>
                </div>
                <div className="divide-y divide-slate-100">
                  {notices.slice(0, 3).map((n) => (
                    <div key={n.id} className="px-5 py-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          {n.title}
                        </span>
                        {n.pinned && (
                          <IconCheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                        {n.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
