"use client";

import { useEffect, useRef, useState } from "react";

import type { IconName } from "@/components/ui/icon";

export type StageKey = "initialization" | "reconnaissance" | "scanning" | "analysis" | "report";

export const STAGES: { key: StageKey; icon: IconName; from: number }[] = [
  { key: "initialization", icon: "shield", from: 0 },
  { key: "reconnaissance", icon: "search", from: 14 },
  { key: "scanning", icon: "search", from: 32 },
  { key: "analysis", icon: "code", from: 78 },
  { key: "report", icon: "file", from: 94 },
];

export type LogKey = "start" | "fetch" | "recon" | "scanSqli" | "sqliFound" | "scanXss" | "xssFound" | "scanMisconfig" | "misconfigFound" | "analyze" | "report";

export interface ScanLogEntry {
  at: number;
  icon: IconName;
  tone: "gn" | "bl" | "red";
  /** Key in scans.progress.logs. The view translates it, so entries stay language-neutral. */
  key: LogKey;
  values: { url?: string; count?: number };
  time: string;
}

const LOGS: { at: number; icon: IconName; key: LogKey; count?: number }[] = [
  { at: 0, icon: "check", key: "start" },
  { at: 6, icon: "info", key: "fetch" },
  { at: 14, icon: "check", key: "recon", count: 12 },
  { at: 24, icon: "play", key: "scanSqli" },
  { at: 40, icon: "check", key: "sqliFound", count: 2 },
  { at: 48, icon: "arrowR", key: "scanXss" },
  { at: 60, icon: "check", key: "xssFound", count: 1 },
  { at: 68, icon: "play", key: "scanMisconfig" },
  { at: 80, icon: "check", key: "misconfigFound", count: 3 },
  { at: 88, icon: "play", key: "analyze" },
  { at: 96, icon: "check", key: "report" },
];

/** Demo run length in real seconds. The displayed clock runs 6x faster to feel like a real scan. */
const DEMO_SECONDS = 22;
const CLOCK_SPEED = 6;

export function mmss(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Frontend-only progress simulation. Swap this hook's internals for polling or an event stream
 * when a real scan source exists; the components only read the returned shape.
 */
export function useScanProgress(target: string) {
  const [percent, setPercent] = useState(0);
  const start = useRef<number | null>(null);

  useEffect(() => {
    start.current = Date.now();
    const timer = setInterval(() => {
      const elapsed = (Date.now() - (start.current ?? Date.now())) / 1000;
      const p = Math.min(100, Math.round((elapsed / DEMO_SECONDS) * 100));
      setPercent(p);
      if (p >= 100) clearInterval(timer);
    }, 400);
    return () => clearInterval(timer);
  }, []);

  const elapsedSeconds = (percent / 100) * DEMO_SECONDS * CLOCK_SPEED;
  const eta = ((100 - percent) / 100) * 65;
  const done = percent >= 100;

  const logs: ScanLogEntry[] = LOGS.filter((l) => l.at <= percent).map((l) => {
    const sec = Math.round((l.at / 100) * DEMO_SECONDS * CLOCK_SPEED);
    return {
      at: l.at,
      icon: l.icon,
      tone: l.icon === "check" ? "gn" : l.icon === "info" ? "bl" : "red",
      key: l.key,
      values: { url: target, count: l.count },
      time: `[10:${String(24 + Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}]`,
    };
  });

  return {
    percent,
    done,
    elapsed: mmss(elapsedSeconds),
    eta: mmss(eta),
    logs,
    stages: STAGES.map((stage, i) => {
      const next = STAGES[i + 1]?.from ?? 101;
      const state: "done" | "now" | "pending" = done || percent >= next ? "done" : percent >= stage.from ? "now" : "pending";
      return { ...stage, state };
    }),
    stats: {
      endpoints: percent < 14 ? Math.round((percent / 14) * 12) : 12,
      potential: percent < 32 ? 0 : Math.round(((percent - 30) / 70) * 28),
      tests: done ? 0 : percent < 14 ? 2 : 5,
    },
  };
}
