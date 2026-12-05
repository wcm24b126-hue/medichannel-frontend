"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { IconPlus, IconSearch, IconUsers } from "@/components/Icons";

export default function PatientsPage() {
  const { patients, currentUser, addPatientRecord } = useMediChannel();
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    age: "30",
    gender: "Female",
    phone: "",
    bloodGroup: "O+",
    allergies: "None reported",
  });

  const canRegister =
    currentUser.role === "MANAGER" ||
    currentUser.role === "ADMIN" ||
    currentUser.role === "DOCTOR";

  const filtered = patients.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.mrn.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addPatientRecord(form);
    setForm({
      name: "",
      age: "30",
      gender: "Female",
      phone: "",
      bloodGroup: "O+",
      allergies: "None reported",
    });
    setShowAdd(false);
  };

  return (
    <PortalShell
      title="Patient Registry"
      subtitle="Medical record numbers (MRN), allergy alerts, and visit history"
    >
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="relative flex-1 max-w-sm">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient name, MRN, or phone..."
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
            />
          </div>

          {canRegister && (
            <button
              type="button"
              onClick={() => setShowAdd((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
            >
              <IconPlus className="w-4 h-4" />
              Register Patient
            </button>
          )}
        </div>

        {canRegister && showAdd && (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-teal-200 bg-white p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <IconUsers className="w-4.5 h-4.5 text-teal-700" />
              <span>New Patient Profile</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="number"
                placeholder="Age"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="tel"
                required
                placeholder="Phone (+94 ...)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <select
                value={form.bloodGroup}
                onChange={(e) =>
                  setForm({ ...form, bloodGroup: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              >
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((bg) => (
                  <option key={bg} value={bg}>
                    Blood Group: {bg}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Known Allergies"
                value={form.allergies}
                onChange={(e) =>
                  setForm({ ...form, allergies: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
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
                className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white"
              >
                Save Patient
              </button>
            </div>
          </form>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5">MRN</th>
                  <th className="px-5 py-3.5">Patient</th>
                  <th className="px-5 py-3.5">Demographics</th>
                  <th className="px-5 py-3.5">Blood Group</th>
                  <th className="px-5 py-3.5">Allergies</th>
                  <th className="px-5 py-3.5">Visits</th>
                  <th className="px-5 py-3.5">Last Visit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-mono font-bold text-teal-800">
                      {p.mrn}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{p.name}</p>
                      <p className="text-[11px] text-slate-500">{p.phone}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {p.age} yrs • {p.gender}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 font-mono font-bold text-rose-700">
                        {p.bloodGroup}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          p.allergies.toLowerCase().includes("none")
                            ? "bg-slate-100 text-slate-600"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {p.allergies}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono font-semibold text-slate-800 tabular-nums">
                      {p.visitsCount}
                    </td>
                    <td className="px-5 py-4 text-slate-500 tabular-nums">
                      {p.lastVisit}
                    </td>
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
