"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import BookingModal from "@/components/BookingModal";
import { useMediChannel } from "@/context/MediChannelContext";
import { IconPlus, IconSearch, IconStar, IconStethoscope } from "@/components/Icons";

export default function DoctorsPage() {
  const {
    doctors,
    specialisations,
    sessions,
    currentUser,
    addDoctor,
  } = useMediChannel();

  const [specFilter, setSpecFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSessionId, setBookingSessionId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    specialisation: specialisations[0]?.name || "Cardiology",
    qualification: "MBBS, MD",
    slmcReg: "",
    fee: "3500",
    bio: "",
  });

  const canManage =
    currentUser.role === "MANAGER" || currentUser.role === "ADMIN";

  const filtered = doctors.filter((d) => {
    const matchSpec = specFilter === "ALL" || d.specialisation === specFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.specialisation.toLowerCase().includes(q) ||
      d.slmcReg.toLowerCase().includes(q);
    return matchSpec && matchQ;
  });

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addDoctor(form);
    setForm({
      name: "",
      specialisation: specialisations[0]?.name || "Cardiology",
      qualification: "MBBS, MD",
      slmcReg: "",
      fee: "3500",
      bio: "",
    });
    setShowAdd(false);
  };

  return (
    <PortalShell
      title="Doctors & Specialisations"
      subtitle="Specialist directory, SLMC credentials, and consultation fee schedule"
    >
      <div className="space-y-6">
        {/* Filter & Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSpecFilter("ALL")}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                specFilter === "ALL"
                  ? "bg-teal-700 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              All ({doctors.length})
            </button>
            {specialisations.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSpecFilter(sp.name)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  specFilter === sp.name
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {sp.name}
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
                placeholder="Search doctor or SLMC..."
                className="w-full sm:w-56 rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
            </div>
            {canManage && (
              <button
                type="button"
                onClick={() => setShowAdd((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
              >
                <IconPlus className="w-4 h-4" />
                Add Consultant
              </button>
            )}
          </div>
        </div>

        {/* Manager Add Doctor Form */}
        {canManage && showAdd && (
          <form
            onSubmit={handleAddDoctor}
            className="rounded-2xl border border-teal-200 bg-white p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <IconStethoscope className="w-4.5 h-4.5 text-teal-700" />
              <span>Register New Consultant Doctor</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Doctor Name (e.g. Dr. Ashen Silva)"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
              <select
                value={form.specialisation}
                onChange={(e) =>
                  setForm({ ...form, specialisation: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              >
                {specialisations.map((sp) => (
                  <option key={sp.id} value={sp.name}>
                    {sp.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="SLMC Registration (e.g. SLMC-26101)"
                value={form.slmcReg}
                onChange={(e) => setForm({ ...form, slmcReg: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Fee (LKR)"
                value={form.fee}
                onChange={(e) => setForm({ ...form, fee: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Qualifications (e.g. MBBS, MD, MRCP)"
                value={form.qualification}
                onChange={(e) =>
                  setForm({ ...form, qualification: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Short clinical bio"
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Save Doctor Profile
              </button>
            </div>
          </form>
        )}

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((doc) => {
            const nextSession = sessions.find((s) => s.doctorId === doc.id);
            return (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-sm font-bold text-white">
                        {doc.initials}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-semibold text-teal-700">
                          {doc.specialisation}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        doc.status === "IN_SESSION"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : doc.status === "AVAILABLE"
                          ? "bg-sky-50 text-sky-700 border border-sky-200"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {doc.status.replace("_", " ")}
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-medium text-slate-700">
                    {doc.qualification}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {doc.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="font-mono rounded-md bg-slate-100 px-2 py-0.5 text-[11px]">
                      {doc.slmcReg}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                      <IconStar className="w-3.5 h-3.5" filled />
                      {doc.rating} ({doc.reviewCount})
                    </span>
                    <span>{doc.experienceYears} yrs exp</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-slate-400">Consultation Fee</p>
                    <p className="text-sm font-bold text-slate-900 tabular-nums">
                      LKR {doc.fee.toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingSessionId(nextSession?.id || null);
                      setBookingOpen(true);
                    }}
                    className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
                  >
                    Book Channel
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BookingModal
        open={bookingOpen}
        initialSessionId={bookingSessionId}
        onClose={() => setBookingOpen(false)}
      />
    </PortalShell>
  );
}
