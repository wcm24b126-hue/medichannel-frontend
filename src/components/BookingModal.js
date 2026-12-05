"use client";

import { useState } from "react";
import Link from "next/link";
import { useMediChannel } from "@/context/MediChannelContext";
import {
  IconCalendar,
  IconCheckCircle,
  IconClock,
  IconStethoscope,
  IconX,
} from "@/components/Icons";

export default function BookingModal({ open, initialSessionId, onClose }) {
  const { sessions, currentUser, bookAppointment } = useMediChannel();
  const availableSessions = sessions.filter((s) => s.bookedTokens < s.maxTokens);

  const [selectedSessionId, setSelectedSessionId] = useState(
    initialSessionId || availableSessions[0]?.id || ""
  );
  const [patientName, setPatientName] = useState(currentUser?.name || "");
  const [patientPhone, setPatientPhone] = useState("+94 77 412 8890");
  const [channelType, setChannelType] = useState("IN_PERSON");
  const [notes, setNotes] = useState("");
  const [confirmedAppt, setConfirmedAppt] = useState(null);

  if (!open) return null;

  const activeSessionId =
    initialSessionId && sessions.some((s) => s.id === initialSessionId)
      ? selectedSessionId || initialSessionId
      : selectedSessionId || availableSessions[0]?.id || "";

  const chosenSession =
    sessions.find((s) => s.id === activeSessionId) || availableSessions[0];

  const handleClose = () => {
    setConfirmedAppt(null);
    setNotes("");
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!chosenSession) return;
    const created = bookAppointment({
      sessionId: chosenSession.id,
      patientName,
      patientPhone,
      channelType,
      notes,
    });
    if (created) {
      setConfirmedAppt(created);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book Channelling Appointment"
    >
      <div className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white">
              <IconStethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {confirmedAppt ? "Channel Token Confirmed" : "Book Doctor Channelling"}
              </h2>
              <p className="text-xs text-slate-500">
                Instant token reservation with live queue tracking
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 transition"
            aria-label="Close modal"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        {confirmedAppt ? (
          <div className="p-6 space-y-5">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 text-center">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-teal-700 text-white">
                <IconCheckCircle className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">
                Confirmed Token Number
              </p>
              <p className="mt-1 font-mono text-4xl font-bold text-teal-900 tabular-nums">
                #{String(confirmedAppt.tokenNumber).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs font-mono text-teal-700">
                Ref: {confirmedAppt.reference} • {confirmedAppt.roomCode}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">Consultant</p>
                <p className="font-semibold text-slate-900">{confirmedAppt.doctorName}</p>
                <p className="text-xs text-teal-700">{confirmedAppt.specialisation}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Schedule</p>
                <p className="font-semibold text-slate-900 tabular-nums">
                  {confirmedAppt.date} • {confirmedAppt.timeSlot}
                </p>
                <p className="text-xs text-slate-500">
                  {confirmedAppt.channelType === "ONLINE_CHAT"
                    ? "Online Consultation Chat"
                    : `In-Person (${confirmedAppt.roomCode})`}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Patient</p>
                <p className="font-medium text-slate-800">{confirmedAppt.patientName}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Consultation Fee</p>
                <p className="font-semibold text-slate-900 tabular-nums">
                  LKR {confirmedAppt.fee.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/queue"
                onClick={handleClose}
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition"
              >
                Track Live Queue
              </Link>
              <Link
                href="/appointments"
                onClick={handleClose}
                className="flex-1 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                View My Appointments
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Select Channelling Session
              </label>
              <select
                value={activeSessionId}
                onChange={(e) => setSelectedSessionId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              >
                {availableSessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.doctorName} ({s.specialisation}) — {s.date} {s.startTime} • {s.roomCode}
                  </option>
                ))}
              </select>
            </div>

            {chosenSession && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-100 bg-teal-50/60 px-4 py-3 text-xs">
                <div className="flex items-center gap-3 text-slate-700">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <IconCalendar className="w-3.5 h-3.5 text-teal-700" />
                    {chosenSession.date}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <IconClock className="w-3.5 h-3.5 text-teal-700" />
                    {chosenSession.startTime} – {chosenSession.endTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono font-semibold text-teal-800 border border-teal-200">
                    Next Token #{chosenSession.bookedTokens + 1}
                  </span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    LKR {chosenSession.fee.toLocaleString()}
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Patient Full Name
                </label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="+94 77 000 0000"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Consultation Mode
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: "IN_PERSON", label: "In-Person Clinic", sub: chosenSession?.roomCode || "Room" },
                  { id: "ONLINE_CHAT", label: "Online Chat Consult", sub: "Real-time clinical thread" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChannelType(opt.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                      channelType === opt.id
                        ? "border-teal-600 bg-teal-50/70 ring-1 ring-teal-600"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-900">{opt.label}</p>
                    <p className="text-[11px] text-slate-500">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Symptoms / Consultation Note (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Brief reason for visit or lab report reference..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 transition"
              >
                Confirm Channelling
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
