"use client";

import { createContext, useContext, useState } from "react";
import {
  INITIAL_APPOINTMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CHAT_THREADS,
  INITIAL_DOCTORS,
  INITIAL_FEEDBACK,
  INITIAL_NOTICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PATIENTS,
  INITIAL_QUEUE,
  INITIAL_ROOMS,
  INITIAL_SESSIONS,
  INITIAL_SPECIALISATIONS,
  INITIAL_USERS,
  ROLE_META,
} from "@/data/mockData";

const MediChannelContext = createContext(null);

const DEMO_USERS_BY_ROLE = {
  CUSTOMER: {
    id: "usr-1",
    name: "Kasun Wickramasinghe",
    email: "kasun.w@medichannel.lk",
    role: "CUSTOMER",
  },
  DOCTOR: {
    id: "usr-2",
    name: "Dr. Nimal Perera",
    email: "nimal.perera@medichannel.lk",
    role: "DOCTOR",
  },
  MANAGER: {
    id: "usr-3",
    name: "Amaya Silva",
    email: "amaya.manager@medichannel.lk",
    role: "MANAGER",
  },
  ADMIN: {
    id: "usr-4",
    name: "Ruwan Bandara",
    email: "ruwan.admin@medichannel.lk",
    role: "ADMIN",
  },
};

function formatNowTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function formatNowTimestamp() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}

export function MediChannelProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(DEMO_USERS_BY_ROLE.CUSTOMER);
  const [specialisations, setSpecialisations] = useState(INITIAL_SPECIALISATIONS);
  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [chatThreads, setChatThreads] = useState(INITIAL_CHAT_THREADS);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [feedbackList, setFeedbackList] = useState(INITIAL_FEEDBACK);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [toast, setToast] = useState(null);

  const pushToast = (title, description) => {
    const id = Date.now();
    setToast({ id, title, description });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3600);
  };

  const appendAudit = (action, target, actorOverride) => {
    const actor = actorOverride || currentUser;
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        timestamp: formatNowTimestamp(),
        actor: actor.name,
        role: actor.role,
        action,
        target,
        ip: "127.0.0.1",
      },
      ...prev,
    ]);
  };

  const switchRole = (role) => {
    const nextUser = DEMO_USERS_BY_ROLE[role] || DEMO_USERS_BY_ROLE.CUSTOMER;
    setCurrentUser(nextUser);
    pushToast(
      `Switched to ${ROLE_META[role]?.label || role}`,
      `Signed in as ${nextUser.name}`
    );
  };

  const signInWithCredentials = ({ email, role, name }) => {
    const template = DEMO_USERS_BY_ROLE[role] || DEMO_USERS_BY_ROLE.CUSTOMER;
    const signedIn = {
      id: `usr-${Date.now()}`,
      name: name?.trim() || template.name,
      email: email?.trim() || template.email,
      role: template.role,
    };
    setCurrentUser(signedIn);
    appendAudit("AUTH_LOGIN", `Signed in to ${signedIn.role} portal`, signedIn);
    pushToast("Welcome to MediChannel", `Authenticated as ${signedIn.name}`);
    return signedIn;
  };

  const bookAppointment = ({
    sessionId,
    patientName,
    patientPhone,
    channelType,
    notes,
  }) => {
    const targetSession = sessions.find((s) => s.id === sessionId);
    if (!targetSession) return null;

    const nextToken = targetSession.bookedTokens + 1;
    const refCode = `MCH-${9050 + appointments.length + 1}`;
    const newAppt = {
      id: `apt-${Date.now()}`,
      reference: refCode,
      sessionId: targetSession.id,
      doctorId: targetSession.doctorId,
      doctorName: targetSession.doctorName,
      specialisation: targetSession.specialisation,
      roomCode: targetSession.roomCode,
      patientId: "pat-custom",
      patientName: patientName.trim() || currentUser.name,
      patientPhone: patientPhone.trim() || "+94 77 000 0000",
      date: targetSession.date,
      timeSlot: targetSession.startTime,
      tokenNumber: nextToken,
      fee: targetSession.fee,
      channelType: channelType || "IN_PERSON",
      status: "CONFIRMED",
      notes: notes?.trim() || "General channelling consultation",
    };

    setAppointments((prev) => [newAppt, ...prev]);
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId ? { ...s, bookedTokens: nextToken } : s
      )
    );
    setQueue((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}`,
        sessionId: targetSession.id,
        tokenNumber: nextToken,
        patientName: newAppt.patientName,
        reference: refCode,
        roomCode: targetSession.roomCode,
        status: "WAITING",
        etaMinutes: Math.max(8, (nextToken - targetSession.currentToken) * 10),
      },
    ]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Booking Confirmed (${refCode})`,
        message: `Token #${nextToken} reserved with ${targetSession.doctorName} in ${targetSession.roomCode}.`,
        time: "Just now",
        read: false,
        type: "APPOINTMENT",
      },
      ...prev,
    ]);
    appendAudit(
      "APPOINTMENT_BOOKED",
      `${refCode} • ${targetSession.doctorName} • Token #${nextToken}`
    );
    pushToast(
      `Appointment Confirmed • Token #${nextToken}`,
      `${refCode} with ${targetSession.doctorName}`
    );
    return newAppt;
  };

  const updateAppointmentStatus = (appointmentId, status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status } : a))
    );
    const found = appointments.find((a) => a.id === appointmentId);
    if (found) {
      appendAudit("APPOINTMENT_STATUS", `${found.reference} → ${status}`);
      pushToast("Appointment Updated", `${found.reference} marked as ${status}`);
    }
  };

  const advanceQueueSession = (sessionId) => {
    const sessionEntries = queue
      .filter((q) => q.sessionId === sessionId)
      .sort((a, b) => a.tokenNumber - b.tokenNumber);

    const activeEntry = sessionEntries.find((q) => q.status === "IN_CONSULTATION");
    const calledEntry = sessionEntries.find((q) => q.status === "CALLED");
    const nextWaiting = sessionEntries.find((q) => q.status === "WAITING");

    if (!calledEntry && !nextWaiting && !activeEntry) return;

    const promotedId = calledEntry ? calledEntry.id : nextWaiting?.id;
    const nextUpAfterPromoted = calledEntry ? nextWaiting?.id : null;
    const promotedToken = calledEntry
      ? calledEntry.tokenNumber
      : nextWaiting?.tokenNumber;

    setQueue((prev) =>
      prev.map((entry) => {
        if (entry.sessionId !== sessionId) return entry;
        if (activeEntry && entry.id === activeEntry.id) {
          return { ...entry, status: "COMPLETED", etaMinutes: 0 };
        }
        if (promotedId && entry.id === promotedId) {
          return { ...entry, status: "IN_CONSULTATION", etaMinutes: 0 };
        }
        if (nextUpAfterPromoted && entry.id === nextUpAfterPromoted) {
          return { ...entry, status: "CALLED", etaMinutes: 3 };
        }
        if (entry.status === "WAITING") {
          return {
            ...entry,
            etaMinutes: Math.max(4, entry.etaMinutes - 10),
          };
        }
        return entry;
      })
    );

    if (promotedToken) {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId ? { ...s, currentToken: promotedToken } : s
        )
      );
      appendAudit(
        "QUEUE_TOKEN_CALLED",
        `Session ${sessionId} • Token #${promotedToken}`
      );
      pushToast(
        `Now Serving Token #${promotedToken}`,
        `Queue updated for session ${sessionId}`
      );
    } else if (activeEntry) {
      appendAudit(
        "QUEUE_COMPLETED",
        `Session ${sessionId} • Token #${activeEntry.tokenNumber} completed`
      );
      pushToast("Consultation Completed", `Token #${activeEntry.tokenNumber} finished`);
    }
  };

  const updateQueueItemStatus = (queueId, status) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === queueId ? { ...item, status } : item))
    );
    const target = queue.find((item) => item.id === queueId);
    if (target) {
      appendAudit("QUEUE_STATUS", `Token #${target.tokenNumber} → ${status}`);
      pushToast(`Token #${target.tokenNumber}`, `Status changed to ${status}`);
    }
  };

  const sendChatMessage = (threadId, text) => {
    if (!text.trim()) return;
    const senderType = currentUser.role === "DOCTOR" ? "DOCTOR" : "CUSTOMER";
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: senderType,
      senderName: currentUser.name,
      text: text.trim(),
      time: formatNowTime(),
    };
    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, unreadCount: 0, messages: [...t.messages, newMsg] }
          : t
      )
    );
    appendAudit("CHAT_MESSAGE_SENT", `Thread ${threadId}`);
  };

  const createSession = ({ doctorId, roomId, date, startTime, endTime, maxTokens, mode }) => {
    const doc = doctors.find((d) => d.id === doctorId);
    const room = rooms.find((r) => r.id === roomId);
    if (!doc || !room) return;
    const newSession = {
      id: `ses-${100 + sessions.length + 1}`,
      doctorId: doc.id,
      doctorName: doc.name,
      specialisation: doc.specialisation,
      roomId: room.id,
      roomCode: room.code,
      roomName: room.name,
      date,
      startTime,
      endTime,
      maxTokens: Number(maxTokens) || 20,
      bookedTokens: 0,
      currentToken: 0,
      fee: doc.fee,
      mode: mode || "IN_PERSON",
      status: "SCHEDULED",
    };
    setSessions((prev) => [newSession, ...prev]);
    appendAudit("SESSION_CREATED", `${doc.name} • ${room.code} (${date} ${startTime})`);
    pushToast("Session Scheduled", `${doc.name} assigned to ${room.code}`);
  };

  const toggleSessionStatus = (sessionId) => {
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== sessionId) return s;
        const nextStatus = s.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
        return { ...s, status: nextStatus };
      })
    );
    appendAudit("SESSION_STATUS_TOGGLED", sessionId);
  };

  const addDoctor = ({ name, specialisation, qualification, slmcReg, fee, bio }) => {
    const parts = name.replace(/^Dr\.?\s*/i, "").trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("");
    const newDoc = {
      id: `doc-${Date.now()}`,
      name: name.startsWith("Dr.") ? name : `Dr. ${name}`,
      specialisation,
      qualification: qualification || "MBBS, MD",
      slmcReg: slmcReg || "SLMC-25100",
      experienceYears: 7,
      fee: Number(fee) || 3200,
      rating: 4.9,
      reviewCount: 1,
      status: "AVAILABLE",
      bio: bio || "Specialist consultant available for in-person and online channelling.",
      initials: initials || "DR",
    };
    setDoctors((prev) => [newDoc, ...prev]);
    setSpecialisations((prev) =>
      prev.map((sp) =>
        sp.name === specialisation
          ? { ...sp, doctorsCount: sp.doctorsCount + 1 }
          : sp
      )
    );
    appendAudit("DOCTOR_ADDED", `${newDoc.name} (${specialisation})`);
    pushToast("Doctor Added", `${newDoc.name} added to ${specialisation}`);
  };

  const publishNotice = ({ title, category, priority, body }) => {
    const newNotice = {
      id: `not-${Date.now()}`,
      title,
      category: category || "OPERATIONS",
      priority: priority || "NORMAL",
      publishedBy: currentUser.name,
      publishedAt: formatNowTimestamp().slice(0, 16),
      body,
      pinned: priority === "HIGH",
    };
    setNotices((prev) => [newNotice, ...prev]);
    appendAudit("NOTICE_PUBLISHED", title);
    pushToast("Notice Published", title);
  };

  const submitFeedback = ({ doctorName, rating, comment }) => {
    const newFeedback = {
      id: `fb-${Date.now()}`,
      patientName: currentUser.name,
      doctorName,
      rating: Number(rating) || 5,
      comment,
      createdAt: formatNowTimestamp().slice(0, 10),
    };
    setFeedbackList((prev) => [newFeedback, ...prev]);
    appendAudit("FEEDBACK_SUBMITTED", `${doctorName} (${rating}★)`);
    pushToast("Thank You for Your Feedback", `Review submitted for ${doctorName}`);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const updateUserRoleAndStatus = (userId, updates) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updates } : u))
    );
    const target = users.find((u) => u.id === userId);
    if (target) {
      appendAudit(
        "USER_UPDATED",
        `${target.name} → ${updates.role || target.role} (${updates.status || target.status})`
      );
      pushToast("User Updated", `${target.name} access permissions saved`);
    }
  };

  const addPatientRecord = ({ name, age, gender, phone, bloodGroup, allergies }) => {
    const newPatient = {
      id: `pat-${Date.now()}`,
      mrn: `MC-2026-${450 + patients.length + 1}`,
      name,
      age: Number(age) || 30,
      gender: gender || "Female",
      phone,
      email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      bloodGroup: bloodGroup || "O+",
      allergies: allergies || "None reported",
      lastVisit: formatNowTimestamp().slice(0, 10),
      visitsCount: 1,
    };
    setPatients((prev) => [newPatient, ...prev]);
    appendAudit("PATIENT_REGISTERED", `${newPatient.mrn} • ${name}`);
    pushToast("Patient Registered", `${name} (${newPatient.mrn})`);
  };

  return (
    <MediChannelContext.Provider
      value={{
        currentUser,
        specialisations,
        doctors,
        rooms,
        sessions,
        patients,
        appointments,
        queue,
        chatThreads,
        notices,
        feedbackList,
        notifications,
        users,
        auditLogs,
        toast,
        setToast,
        switchRole,
        signInWithCredentials,
        bookAppointment,
        updateAppointmentStatus,
        advanceQueueSession,
        updateQueueItemStatus,
        sendChatMessage,
        createSession,
        toggleSessionStatus,
        addDoctor,
        publishNotice,
        submitFeedback,
        markAllNotificationsRead,
        updateUserRoleAndStatus,
        addPatientRecord,
      }}
    >
      {children}
    </MediChannelContext.Provider>
  );
}

export function useMediChannel() {
  const ctx = useContext(MediChannelContext);
  if (!ctx) {
    throw new Error("useMediChannel must be used inside MediChannelProvider");
  }
  return ctx;
}
