"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import BookingModal from "@/components/BookingModal";
import { useMediChannel } from "@/context/MediChannelContext";
import {
  IconCalendar,
  IconClock,
  IconPlus,
  IconSearch,
} from "@/components/Icons";

const STATUS_TABS = [
  "ALL",
  "CONFIRMED",
  "CHECKED_IN",
  "IN_CONSULTATION",
  "COMPLETED",
  "CANCELLED",
];

export default function AppointmentsPage() {
  const { appointments, currentUser, updateAppointmentStatus } = useMediChannel();
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [bookingOpen, setBookingOpen] = useState(false);

  const filtered = appointments.filter((a) => {
    const matchesStatus = statusFilter === "ALL" || a.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.reference.toLowerCase().includes(q) ||
      a.doctorName.toLowerCase().includes(q) ||
      a.patientName.toLowerCase().includes(q) ||
      a.specialisation.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const canOperate =
    currentUser.role === "DOCTOR" ||
    currentUser.role === "MANAGER" ||
    currentUser.role === "ADMIN";

  return (
    <PortalShell
      title="Appointments & Channelling"
      subtitle="Reserve clinic tokens, check in patients, and manage consultation bookings"
    >
      <div className="space-y-5">
        {/* Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap gap-1.5">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === tab
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {tab.replace("_", " ")}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative">
              <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ref, doctor, patient..."
                className="w-full sm:w-64 rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
            >
              <IconPlus className="w-4 h-4" />
              New Channelling
            </button>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5">Token / Ref</th>
                  <th className="px-5 py-3.5">Patient</th>
                  <th className="px-5 py-3.5">Consultant &amp; Room</th>
                  <th className="px-5 py-3.5">Schedule</th>
                  <th className="px-5 py-3.5">Mode</th>
                  <th className="px-5 py-3.5">Fee</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 border border-teal-200 font-mono text-xs font-bold text-teal-800">
                          #{String(apt.tokenNumber).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-700">
                          {apt.reference}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 text-xs sm:text-sm">
                        {apt.patientName}
                      </p>
                      <p className="text-[11px] text-slate-500">{apt.patientPhone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 text-xs sm:text-sm">
                        {apt.doctorName}
                      </p>
                      <p className="text-[11px] text-teal-700">
                        {apt.specialisation} • {apt.roomCode}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600 tabular-nums">
                      <div className="flex items-center gap-1">
                        <IconCalendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{apt.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <IconClock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{apt.timeSlot}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                        {apt.channelType === "ONLINE_CHAT"
                          ? "ONLINE CHAT"
                          : "IN-PERSON"}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-900 text-xs tabular-nums">
                      LKR {apt.fee.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          apt.status === "IN_CONSULTATION"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : apt.status === "CHECKED_IN"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : apt.status === "CANCELLED"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : apt.status === "COMPLETED"
                            ? "bg-slate-100 text-slate-600"
                            : "bg-sky-50 text-sky-700 border border-sky-200"
                        }`}
                      >
                        {apt.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {apt.status === "CONFIRMED" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "CHECKED_IN")
                            }
                            className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-100"
                          >
                            Check In
                          </button>
                        )}
                        {canOperate && apt.status === "CHECKED_IN" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "IN_CONSULTATION")
                            }
                            className="rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-teal-800"
                          >
                            Start
                          </button>
                        )}
                        {canOperate && apt.status === "IN_CONSULTATION" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "COMPLETED")
                            }
                            className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                          >
                            Complete
                          </button>
                        )}
                        {(apt.status === "CONFIRMED" ||
                          apt.status === "CHECKED_IN") && (
                          <button
                            type="button"
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "CANCELLED")
                            }
                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-10 text-center text-xs text-slate-500"
                    >
                      No appointments match your current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </PortalShell>
  );
}
