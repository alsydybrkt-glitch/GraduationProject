"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Frontend-only "Mark as Fixed" state, kept for the browser session so the results list and the
 * detail page agree. Replace with a mutation against the API when one exists.
 */
const KEY = "isc_fixed_vulns";
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(window.sessionStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* session storage unavailable: state lasts for this page view */
  }
  listeners.forEach((l) => l());
}

const EMPTY: string[] = [];

export function useFixedVulnerabilities() {
  const fixed = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
  const isFixed = useCallback((id: string) => fixed.includes(id), [fixed]);
  const toggle = useCallback((id: string) => {
    const current = read();
    write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);
  return { isFixed, toggle };
}
