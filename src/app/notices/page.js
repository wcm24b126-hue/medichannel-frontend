"use client";

import { useState } from "react";
import PortalShell from "@/components/PortalShell";
import { useMediChannel } from "@/context/MediChannelContext";
import { IconMegaphone, IconPlus, IconStar } from "@/components/Icons";

export default function NoticesPage() {
  const {
    notices,
    feedbackList,
    doctors,
    currentUser,
    publishNotice,
    submitFeedback,
  } = useMediChannel();

  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [noticeForm, setNoticeForm] = useState({
    title: "",
    category: "OPERATIONS",
    priority: "NORMAL",
    body: "",
  });

  const [fbForm, setFbForm] = useState({
    doctorName: doctors[0]?.name || "Dr. Nimal Perera",
    rating: 5,
    comment: "",
  });

  const canPublish =
    currentUser.role === "MANAGER" || currentUser.role === "ADMIN";

  const handleNoticeSubmit = (e) => {
    e.preventDefault();
    if (!noticeForm.title.trim() || !noticeForm.body.trim()) return;
    publishNotice(noticeForm);
    setNoticeForm({
      title: "",
      category: "OPERATIONS",
      priority: "NORMAL",
      body: "",
    });
    setShowNoticeForm(false);
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!fbForm.comment.trim()) return;
    submitFeedback(fbForm);
    setFbForm({ ...fbForm, comment: "", rating: 5 });
  };

  return (
    <PortalShell
      title="Notices & Patient Feedback"
      subtitle="Hospital announcements, clinic advisories, and consultation reviews"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Notices Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IconMegaphone className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">
                Hospital Notices ({notices.length})
              </h2>
            </div>
            {canPublish && (
              <button
                type="button"
                onClick={() => setShowNoticeForm((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <IconPlus className="w-4 h-4" />
                Publish Notice
              </button>
            )}
          </div>

          {canPublish && showNoticeForm && (
            <form
              onSubmit={handleNoticeSubmit}
              className="rounded-2xl border border-teal-200 bg-white p-5 space-y-3 shadow-sm"
            >
              <input
                type="text"
                required
                placeholder="Notice headline..."
                value={noticeForm.title}
                onChange={(e) =>
                  setNoticeForm({ ...noticeForm, title: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={noticeForm.category}
                  onChange={(e) =>
                    setNoticeForm({ ...noticeForm, category: e.target.value })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="OPERATIONS">OPERATIONS</option>
                  <option value="CLINICAL">CLINICAL</option>
                  <option value="SYSTEM">SYSTEM</option>
                </select>
                <select
                  value={noticeForm.priority}
                  onChange={(e) =>
                    setNoticeForm({ ...noticeForm, priority: e.target.value })
                  }
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="NORMAL">Normal Priority</option>
                  <option value="HIGH">High Priority (Pinned)</option>
                </select>
              </div>
              <textarea
                rows={3}
                required
                placeholder="Announcement details..."
                value={noticeForm.body}
                onChange={(e) =>
                  setNoticeForm({ ...noticeForm, body: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNoticeForm(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white"
                >
                  Post Notice
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {notices.map((n) => (
              <div
                key={n.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs ${
                  n.pinned ? "border-teal-300" : "border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                      {n.category}
                    </span>
                    {n.priority === "HIGH" && (
                      <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                        PINNED
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {n.publishedAt} • {n.publishedBy}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                  {n.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {n.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Column */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Consultation Feedback
          </h2>

          <form
            onSubmit={handleFeedbackSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
          >
            <p className="text-xs font-bold text-slate-800">
              Rate Your Consultation Experience
            </p>
            <select
              value={fbForm.doctorName}
              onChange={(e) =>
                setFbForm({ ...fbForm, doctorName: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} ({d.specialisation})
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFbForm({ ...fbForm, rating: star })}
                  className="p-1 text-amber-500 hover:scale-110 transition"
                  aria-label={`Rate ${star} stars`}
                >
                  <IconStar className="w-5 h-5" filled={star <= fbForm.rating} />
                </button>
              ))}
              <span className="ml-2 text-xs font-semibold text-slate-600">
                {fbForm.rating}/5
              </span>
            </div>

            <textarea
              rows={2}
              required
              placeholder="Share feedback on queue waiting time, room experience, or consultation..."
              value={fbForm.comment}
              onChange={(e) =>
                setFbForm({ ...fbForm, comment: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800 transition"
            >
              Submit Feedback
            </button>
          </form>

          <div className="space-y-3">
            {feedbackList.map((fb) => (
              <div
                key={fb.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {fb.patientName}
                    </p>
                    <p className="text-[11px] font-medium text-teal-700">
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
                <p className="mt-1.5 text-[10px] text-slate-400 tabular-nums">
                  {fb.createdAt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
