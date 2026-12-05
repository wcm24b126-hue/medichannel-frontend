"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { IconBuilding, IconCalendar, IconClock, IconPlus } from "@/components/Icons";

export default function SessionsPage() {
  const {
    rooms,
    sessions,
    doctors,
    currentUser,
    createSession,
    toggleSessionStatus,
  } = useMediChannel();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    doctorId: doctors[0]?.id || "",
    roomId: rooms[0]?.id || "",
    date: "2026-12-06",
    startTime: "09:00",
    endTime: "12:00",
    maxTokens: "20",
    mode: "IN_PERSON",
  });

  const canManage =
    currentUser.role === "MANAGER" ||
    currentUser.role === "ADMIN" ||
    currentUser.role === "DOCTOR";

  const handleCreate = (e) => {
    e.preventDefault();
    createSession(form);
    setShowForm(false);
  };

  return (
    <PortalShell
      title="Rooms & Channelling Sessions"
      subtitle="Manage clinic rooms, equipment readiness, and doctor consultation schedules"
    >
      <div className="space-y-6">
        {/* Rooms Inventory */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">
              Clinical Rooms &amp; Telehealth Pods ({rooms.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.map((rm) => (
              <div
                key={rm.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-lg">
                    <IconBuilding className="w-3.5 h-3.5" />
                    {rm.code}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      rm.status === "OCCUPIED"
                        ? "bg-amber-50 text-amber-800 border border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {rm.status}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                  {rm.name}
                </h3>
                <p className="text-xs text-slate-500">{rm.floor}</p>
                <p className="mt-2 text-[11px] text-slate-600 bg-slate-50 rounded-lg px-2.5 py-1.5">
                  Equipment: {rm.equipment}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sessions Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Scheduled Channelling Sessions
            </h2>
            <p className="text-xs text-slate-500">
              Assign doctors to clinical rooms with token capacity limits
            </p>
          </div>
          {canManage && (
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
            >
              <IconPlus className="w-4 h-4" />
              Create Session
            </button>
          )}
        </div>

        {/* Create Session Form */}
        {canManage && showForm && (
          <form
            onSubmit={handleCreate}
            className="rounded-2xl border border-teal-200 bg-white p-5 shadow-sm space-y-4"
          >
            <h3 className="text-sm font-bold text-slate-900">
              Schedule New Channelling Session
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Consultant
                </label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.specialisation})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Room
                </label>
                <select
                  value={form.roomId}
                  onChange={(e) => setForm({ ...form, roomId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.code} — {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Max Tokens
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={form.maxTokens}
                  onChange={(e) =>
                    setForm({ ...form, maxTokens: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  value={form.startTime}
                  onChange={(e) =>
                    setForm({ ...form, startTime: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  End Time
                </label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Mode
                </label>
                <select
                  value={form.mode}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="IN_PERSON">In-Person</option>
                  <option value="HYBRID">Hybrid (Clinic + Chat)</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Publish Session
              </button>
            </div>
          </form>
        )}

        {/* Sessions Table */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5">Consultant</th>
                  <th className="px-5 py-3.5">Room</th>
                  <th className="px-5 py-3.5">Date &amp; Time</th>
                  <th className="px-5 py-3.5">Tokens</th>
                  <th className="px-5 py-3.5">Status</th>
                  {canManage && <th className="px-5 py-3.5 text-right">Control</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {sessions.map((ses) => (
                  <tr key={ses.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{ses.doctorName}</p>
                      <p className="text-teal-700">{ses.specialisation}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-mono font-semibold text-slate-800">
                        {ses.roomCode}
                      </span>
                      <p className="text-[11px] text-slate-500">{ses.roomName}</p>
                    </td>
                    <td className="px-5 py-4 tabular-nums text-slate-700">
                      <div className="flex items-center gap-1">
                        <IconCalendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{ses.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <IconClock className="w-3.5 h-3.5 text-slate-400" />
                        <span>
                          {ses.startTime} – {ses.endTime}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono tabular-nums">
                      <span className="font-bold text-slate-900">
                        {ses.bookedTokens}/{ses.maxTokens}
                      </span>
                      <p className="text-[11px] text-slate-500">
                        Serving #{ses.currentToken}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          ses.status === "ACTIVE"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : ses.status === "PAUSED"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-sky-50 text-sky-700 border border-sky-200"
                        }`}
                      >
                        {ses.status}
                      </span>
                    </td>
                    {canManage && (
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSessionStatus(ses.id)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-800"
                        >
                          {ses.status === "ACTIVE" ? "Pause" : "Activate"}
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
