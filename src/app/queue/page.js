"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { IconBuilding, IconClock, IconListOrdered } from "@/components/Icons";

export default function QueuePage() {
  const {
    sessions,
    queue,
    currentUser,
    advanceQueueSession,
    updateQueueItemStatus,
  } = useMediChannel();

  const activeSessions = sessions.filter(
    (s) => s.status === "ACTIVE" || s.status === "PAUSED"
  );
  const [selectedSessionId, setSelectedSessionId] = useState(
    activeSessions[0]?.id || sessions[0]?.id || ""
  );

  const chosenSession =
    sessions.find((s) => s.id === selectedSessionId) || sessions[0];

  const sessionQueue = queue
    .filter((q) => q.sessionId === chosenSession?.id)
    .sort((a, b) => a.tokenNumber - b.tokenNumber);

  const inConsult = sessionQueue.find((q) => q.status === "IN_CONSULTATION");
  const called = sessionQueue.find((q) => q.status === "CALLED");
  const waiting = sessionQueue.filter((q) => q.status === "WAITING");

  const canOperate =
    currentUser.role === "DOCTOR" ||
    currentUser.role === "MANAGER" ||
    currentUser.role === "ADMIN";

  return (
    <PortalShell
      title="Live Queue Board & Tracker"
      subtitle="Real-time clinic room tokens, lobby waiting times, and doctor call-next controls"
    >
      <div className="space-y-6">
        {/* Session Selector Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {sessions.slice(0, 4).map((ses) => (
              <button
                key={ses.id}
                type="button"
                onClick={() => setSelectedSessionId(ses.id)}
                className={`rounded-xl border px-3.5 py-2 text-left transition ${
                  chosenSession?.id === ses.id
                    ? "border-teal-600 bg-teal-50 text-teal-900 shadow-xs"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <p className="text-xs font-bold">{ses.doctorName}</p>
                <p className="text-[11px] opacity-80">
                  {ses.roomCode} • {ses.specialisation}
                </p>
              </button>
            ))}
          </div>

          {canOperate && chosenSession && (
            <button
              type="button"
              onClick={() => advanceQueueSession(chosenSession.id)}
              className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 transition"
            >
              Call Next Token →
            </button>
          )}
        </div>

        {/* Lobby Display Banner */}
        {chosenSession && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 rounded-2xl bg-slate-900 p-6 text-white shadow-md flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  NOW SERVING
                </span>
                <span className="font-mono text-xs text-slate-300">
                  {chosenSession.roomCode}
                </span>
              </div>

              <div className="my-6 text-center">
                <p className="font-mono text-6xl font-extrabold tracking-tight text-teal-300 tabular-nums">
                  #{String(inConsult?.tokenNumber || chosenSession.currentToken).padStart(2, "0")}
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  {inConsult?.patientName || "Ready for Next Patient"}
                </p>
                <p className="text-xs text-slate-400 font-mono">
                  {inConsult?.reference || chosenSession.roomName}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <IconBuilding className="w-4 h-4 text-teal-400" />
                  {chosenSession.roomName}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <IconClock className="w-4 h-4 text-teal-400" />
                  {chosenSession.startTime} – {chosenSession.endTime}
                </span>
              </div>
            </div>

            {/* Next Up + Queue List */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2">
                  <IconListOrdered className="w-5 h-5 text-teal-700" />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      Queue Roster ({waiting.length} waiting)
                    </h2>
                    <p className="text-xs text-slate-500">
                      {called
                        ? `Token #${called.tokenNumber} (${called.patientName}) — Please proceed to ${chosenSession.roomCode}`
                        : "Tokens update automatically as consultations progress"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
                {sessionQueue.map((item) => (
                  <div
                    key={item.id}
                    className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 ${
                      item.status === "IN_CONSULTATION"
                        ? "bg-emerald-50/50"
                        : item.status === "CALLED"
                        ? "bg-amber-50/60"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold tabular-nums ${
                          item.status === "IN_CONSULTATION"
                            ? "bg-emerald-600 text-white"
                            : item.status === "CALLED"
                            ? "bg-amber-500 text-white"
                            : item.status === "COMPLETED"
                            ? "bg-slate-100 text-slate-400"
                            : "bg-teal-50 text-teal-800 border border-teal-200"
                        }`}
                      >
                        #{String(item.tokenNumber).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.patientName}
                        </p>
                        <p className="text-xs text-slate-500 font-mono">
                          {item.reference} •{" "}
                          {item.status === "WAITING"
                            ? `Est. wait ~${item.etaMinutes} min`
                            : item.status.replace("_", " ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          item.status === "IN_CONSULTATION"
                            ? "bg-emerald-100 text-emerald-800"
                            : item.status === "CALLED"
                            ? "bg-amber-100 text-amber-800"
                            : item.status === "SKIPPED"
                            ? "bg-rose-100 text-rose-700"
                            : item.status === "COMPLETED"
                            ? "bg-slate-100 text-slate-500"
                            : "bg-sky-50 text-sky-700 border border-sky-200"
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>

                      {canOperate && item.status === "WAITING" && (
                        <button
                          type="button"
                          onClick={() => updateQueueItemStatus(item.id, "CALLED")}
                          className="rounded-lg border border-teal-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-teal-700 hover:bg-teal-50"
                        >
                          Call
                        </button>
                      )}
                      {canOperate &&
                        (item.status === "WAITING" || item.status === "CALLED") && (
                          <button
                            type="button"
                            onClick={() => updateQueueItemStatus(item.id, "SKIPPED")}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-500 hover:text-rose-700"
                          >
                            Skip
                          </button>
                        )}
                    </div>
                  </div>
                ))}
                {sessionQueue.length === 0 && (
                  <div className="p-8 text-center text-xs text-slate-500">
                    No queue tokens generated for this session yet. Book an appointment to join the queue.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </PortalShell>
  );
}
