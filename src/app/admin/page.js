"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { ROLES } from "@/data/mockData";
import { IconSearch, IconShield } from "@/components/Icons";

export default function AdminPage() {
  const {
    users,
    auditLogs,
    currentUser,
    updateUserRoleAndStatus,
  } = useMediChannel();

  const [logSearch, setLogSearch] = useState("");

  const isAuthorized =
    currentUser.role === "ADMIN" || currentUser.role === "MANAGER";

  const filteredLogs = auditLogs.filter((log) => {
    const q = logSearch.trim().toLowerCase();
    return (
      !q ||
      log.action.toLowerCase().includes(q) ||
      log.actor.toLowerCase().includes(q) ||
      log.target.toLowerCase().includes(q)
    );
  });

  return (
    <PortalShell
      title="Users, Roles & Audit Logs"
      subtitle="RBAC access governance and immutable clinical activity stream"
    >
      {!isAuthorized ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center max-w-lg mx-auto">
          <IconShield className="w-8 h-8 text-amber-700 mx-auto mb-2" />
          <h2 className="text-base font-bold text-slate-900">
            Admin or Manager Role Required
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Switch your active role view to <strong>ADMIN</strong> or{" "}
            <strong>MANAGER</strong> in the sidebar to manage system accounts and
            audit trails.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Users & Role Table */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            <div className="border-b border-slate-100 px-5 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  User &amp; Role Management ({users.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Assign CUSTOMER, DOCTOR, MANAGER, or ADMIN roles
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Department</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Last Login</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4">
                        <p className="font-bold text-slate-900">{u.name}</p>
                        <p className="text-[11px] text-slate-500">{u.email}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{u.department}</td>
                      <td className="px-5 py-4">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            updateUserRoleAndStatus(u.id, { role: e.target.value })
                          }
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            updateUserRoleAndStatus(u.id, {
                              status:
                                u.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
                            })
                          }
                          className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                            u.status === "ACTIVE"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-rose-50 text-rose-700 border border-rose-200"
                          }`}
                        >
                          {u.status}
                        </button>
                      </td>
                      <td className="px-5 py-4 font-mono text-[11px] text-slate-500 tabular-nums">
                        {u.lastLogin}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Audit Logs */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Security &amp; Activity Audit Logs
                </h2>
                <p className="text-xs text-slate-500">
                  Live record of bookings, queue transitions, and role changes
                </p>
              </div>
              <div className="relative">
                <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Filter action, actor..."
                  className="rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Timestamp</th>
                    <th className="px-5 py-3">Actor</th>
                    <th className="px-5 py-3">Action</th>
                    <th className="px-5 py-3">Target</th>
                    <th className="px-5 py-3">IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3 font-mono text-[11px] text-slate-500 tabular-nums">
                        {log.timestamp}
                      </td>
                      <td className="px-5 py-3">
                        <span className="font-semibold text-slate-900">
                          {log.actor}
                        </span>
                        <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                          {log.role}
                        </span>
                      </td>
                      <td className="px-5 py-3 font-mono font-bold text-teal-800">
                        {log.action}
                      </td>
                      <td className="px-5 py-3 text-slate-700">{log.target}</td>
                      <td className="px-5 py-3 font-mono text-[11px] text-slate-400">
                        {log.ip}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
