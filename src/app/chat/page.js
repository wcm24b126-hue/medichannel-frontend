"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { IconMessage, IconSend, IconShield } from "@/components/Icons";

const QUICK_REPLIES = [
  "Please share your latest lab report values.",
  "Continue current dosage and monitor BP twice daily.",
  "Your prescription summary has been updated for pharmacy pickup.",
];

export default function ChatPage() {
  const { chatThreads, currentUser, sendChatMessage } = useMediChannel();
  const [activeThreadId, setActiveThreadId] = useState(
    chatThreads[0]?.id || ""
  );
  const [draft, setDraft] = useState("");

  const activeThread =
    chatThreads.find((t) => t.id === activeThreadId) || chatThreads[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;
    sendChatMessage(activeThread.id, draft);
    setDraft("");
  };

  return (
    <PortalShell
      title="Online Consultation Chat"
      subtitle="Encrypted real-time patient & consultant messaging channel"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs min-h-[540px]">
        {/* Left Thread List */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
          <div className="border-b border-slate-100 px-4 py-3.5 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Active Consultations ({chatThreads.length})
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          <div className="divide-y divide-slate-100 overflow-y-auto">
            {chatThreads.map((thread) => {
              const selected = activeThread?.id === thread.id;
              const last = thread.messages[thread.messages.length - 1];
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setActiveThreadId(thread.id)}
                  className={`w-full text-left px-4 py-3.5 transition ${
                    selected
                      ? "bg-teal-50/70 border-l-4 border-l-teal-700"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          thread.online ? "bg-emerald-500" : "bg-slate-300"
                        }`}
                      />
                      <span className="truncate text-sm font-bold text-slate-900">
                        {currentUser.role === "DOCTOR"
                          ? thread.patientName
                          : thread.doctorName}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      {thread.appointmentRef}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-teal-700">
                    {thread.specialisation}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {last?.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Conversation Pane */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-slate-50/40">
          {activeThread ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900">
                      {activeThread.doctorName} ↔ {activeThread.patientName}
                    </h2>
                    <span className="rounded-md bg-teal-50 border border-teal-200 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-800">
                      {activeThread.appointmentRef}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {activeThread.specialisation} •{" "}
                    {activeThread.online ? "Online now" : "Offline"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                  <IconShield className="w-3.5 h-3.5 text-teal-700" />
                  Clinical Thread
                </span>
              </div>

              <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[380px]">
                {activeThread.messages.map((msg) => {
                  const isMine =
                    (currentUser.role === "DOCTOR" && msg.sender === "DOCTOR") ||
                    (currentUser.role !== "DOCTOR" && msg.sender === "CUSTOMER");
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isMine ? "items-end" : "items-start"
                      }`}
                    >
                      <span className="mb-1 text-[10px] font-medium text-slate-400">
                        {msg.senderName} • {msg.time}
                      </span>
                      <div
                        className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                          isMine
                            ? "bg-teal-700 text-white rounded-br-sm"
                            : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-200 bg-white p-4 space-y-2.5">
                {currentUser.role === "DOCTOR" && (
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_REPLIES.map((qr) => (
                      <button
                        key={qr}
                        type="button"
                        onClick={() => setDraft(qr)}
                        className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600 hover:border-teal-300 hover:text-teal-800 transition"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}

                <form onSubmit={handleSend} className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={`Message as ${currentUser.name}...`}
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-teal-800 transition"
                  >
                    <span>Send</span>
                    <IconSend className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-slate-400">
              <IconMessage className="w-8 h-8 mb-2" />
              <p className="text-sm">Select a consultation thread</p>
            </div>
          )}
        </div>
      </div>
    </PortalShell>
  );
}
