"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMediChannel } from "@/context/MediChannelContext";
import { ROLE_META, ROLES } from "@/data/mockData";
import BookingModal from "@/components/BookingModal";
import {
  IconBell,
  IconBuilding,
  IconCalendar,
  IconCheckCircle,
  IconClipboard,
  IconLayoutDashboard,
  IconListOrdered,
  IconLogOut,
  IconMegaphone,
  IconMenu,
  IconMessage,
  IconPlus,
  IconPulse,
  IconShield,
  IconStethoscope,
  IconUsers,
  IconX,
} from "@/components/Icons";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: IconLayoutDashboard, roles: ROLES },
  { href: "/appointments", label: "Appointments", icon: IconCalendar, roles: ROLES },
  { href: "/queue", label: "Live Queue", icon: IconListOrdered, roles: ROLES },
  { href: "/doctors", label: "Doctors & Clinics", icon: IconStethoscope, roles: ROLES },
  { href: "/sessions", label: "Rooms & Sessions", icon: IconBuilding, roles: ["DOCTOR", "MANAGER", "ADMIN"] },
  { href: "/chat", label: "Consult Chat", icon: IconMessage, roles: ["CUSTOMER", "DOCTOR", "ADMIN"] },
  { href: "/patients", label: "Patients", icon: IconUsers, roles: ["DOCTOR", "MANAGER", "ADMIN"] },
  { href: "/notices", label: "Notices & Feedback", icon: IconMegaphone, roles: ROLES },
  { href: "/admin", label: "Users & Audit Logs", icon: IconShield, roles: ["ADMIN", "MANAGER"] },
];

export default function PortalShell({ title, subtitle, children }) {
  const pathname = usePathname();
  const {
    currentUser,
    switchRole,
    notifications,
    markAllNotificationsRead,
    toast,
    setToast,
  } = useMediChannel();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const roleMeta = ROLE_META[currentUser.role] || ROLE_META.CUSTOMER;

  const visibleNav = NAV_ITEMS.filter((item) =>
    item.roles.includes(currentUser.role)
  );

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-slate-200/90">
      <div>
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
              <IconPulse className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-slate-900">
                MediChannel
              </span>
              <span className="block text-[11px] font-medium text-teal-700">
                Hospital Portal
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
            aria-label="Close navigation"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        {/* Role Switcher Pill */}
        <div className="px-4 pt-4 pb-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Active Role View
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${roleMeta.badgeClass}`}
              >
                {roleMeta.short}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => switchRole(r)}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                    currentUser.role === r
                      ? "bg-teal-700 text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-teal-300 hover:text-teal-800"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="px-3 py-2 space-y-1">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-teal-50 text-teal-800 font-semibold border border-teal-200/70"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`w-4.5 h-4.5 shrink-0 ${
                    active ? "text-teal-700" : "text-slate-400"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom User & System Status */}
      <div className="p-4 border-t border-slate-100 space-y-3">
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-emerald-800">
            Live Queue Socket Ready
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${roleMeta.avatarBg}`}
            >
              {currentUser.name
                .split(" ")
                .slice(0, 2)
                .map((s) => s[0])
                .join("")}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                {currentUser.name}
              </p>
              <p className="truncate text-[11px] text-slate-500">
                {currentUser.email}
              </p>
            </div>
          </div>
          <Link
            href="/login"
            title="Switch account / Sign in"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <IconLogOut className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                aria-label="Open menu"
              >
                <IconMenu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                  {title}
                </h1>
                {subtitle && (
                  <p className="truncate text-xs text-slate-500">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                <IconClipboard className="w-3.5 h-3.5" />
                Public Home
              </Link>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-teal-800 transition"
              >
                <IconPlus className="w-3.5 h-3.5" />
                <span>Book Channel</span>
              </button>

              {/* Notification Bell */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 transition"
                  aria-label="Notifications"
                >
                  <IconBell className="w-4.5 h-4.5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white shadow-xl z-40 overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                      <span className="text-xs font-bold text-slate-900">
                        Notifications ({unreadCount} unread)
                      </span>
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-[11px] font-semibold text-teal-700 hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 text-xs ${
                            n.read ? "bg-white" : "bg-teal-50/40"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-900">
                              {n.title}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {n.time}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-600 leading-relaxed">
                            {n.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Global Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-start gap-3 rounded-2xl border border-teal-200 bg-white px-4 py-3 shadow-lg max-w-sm">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
            <IconCheckCircle className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900">{toast.title}</p>
            <p className="text-xs text-slate-600">{toast.description}</p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-600"
            aria-label="Dismiss notification"
          >
            <IconX className="w-4 h-4" />
          </button>
        </div>
      )}

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
