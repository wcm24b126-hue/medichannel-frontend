/**
 * MediChannel API Client Scaffold
 * Configured for Spring Boot REST + Spring WebSocket backend integration.
 * Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_WS_URL in .env.local when connecting to live backend.
 */

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1",
  wsUrl: process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080/ws",
};

export async function apiRequest(path, options = {}) {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("mc_jwt") : null;

  const res = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const message = await res.text().catch(() => res.statusText);
    throw new Error(message || `Request failed (${res.status})`);
  }

  if (res.status === 204) return null;
  return res.json();
}
