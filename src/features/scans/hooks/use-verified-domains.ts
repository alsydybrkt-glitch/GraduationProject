"use client";

import { useCallback, useState } from "react";

import { MOCK_SCANS } from "@/lib/mocks/scans";

const STORAGE_KEY = "isc_verified_domains";

function hostOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function readStored(): string[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

/** Domains a user has proven they own. Seeded with the prototype scan targets; extras are kept for the browser session. */
export function useVerifiedDomains() {
  const [extra, setExtra] = useState<string[]>(() => (typeof window === "undefined" ? [] : readStored()));
  const all = [...MOCK_SCANS.map((s) => hostOf(s.target)), ...extra].filter(Boolean);

  const isVerified = useCallback((hostname: string) => all.some((v) => hostname === v || hostname.endsWith(`.${v}`)), [all]);
  const markVerified = useCallback((hostname: string) => {
    setExtra((prev) => {
      const next = [...prev, hostname];
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage can be unavailable; verification then lasts for this page view only */
      }
      return next;
    });
  }, []);

  return { isVerified, markVerified, domains: Array.from(new Set(all)) };
}
