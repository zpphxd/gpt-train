"use client";

const KEY = "gpt-train.progress.v1";

export type Progress = {
  completed: Record<string, true>;
};

function read(): Progress {
  if (typeof window === "undefined") return { completed: {} };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { completed: {} };
    return JSON.parse(raw) as Progress;
  } catch {
    return { completed: {} };
  }
}

function write(p: Progress) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent("progress-changed", { detail: p }));
}

export function markComplete(chapterSlug: string) {
  const p = read();
  p.completed[chapterSlug] = true;
  write(p);
}

export function markIncomplete(chapterSlug: string) {
  const p = read();
  delete p.completed[chapterSlug];
  write(p);
}

export function isComplete(chapterSlug: string): boolean {
  return !!read().completed[chapterSlug];
}

export function getProgress(): Progress {
  return read();
}

export function getCompletedCount(): number {
  return Object.keys(read().completed).length;
}
