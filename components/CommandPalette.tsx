"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";

type Item = { slug: string; term: string; short: string };

export function CommandPalette({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  const fuse = useMemo(
    () => new Fuse(items, { keys: ["term", "slug", "short"], threshold: 0.35, includeScore: true }),
    [items]
  );

  const results = useMemo(() => {
    if (!q.trim()) return items.slice(0, 12);
    return fuse.search(q).slice(0, 12).map((r) => r.item);
  }, [q, fuse, items]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-md border border-ink-200 bg-white px-3 py-1.5 text-sm text-ink-600 shadow-sm hover:bg-ink-50 sm:inline-flex"
      >
        <span>Search glossary…</span>
        <kbd className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs">⌘K</kbd>
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink-950/40 p-4 pt-24"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-ink-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search the glossary…"
          className="w-full border-b border-ink-200 px-4 py-3 text-base outline-none"
        />
        <ul className="max-h-80 overflow-y-auto">
          {results.length === 0 && <li className="px-4 py-6 text-sm text-ink-400">No matches.</li>}
          {results.map((r) => (
            <li key={r.slug}>
              <button
                type="button"
                className="block w-full px-4 py-3 text-left hover:bg-accent-400/10"
                onClick={() => {
                  setOpen(false);
                  router.push(`/glossary/${r.slug}`);
                }}
              >
                <div className="font-medium text-ink-900">{r.term}</div>
                <div className="line-clamp-1 text-sm text-ink-600">{r.short}</div>
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-ink-200 px-4 py-2 text-xs text-ink-400">
          ⌘K to toggle · Esc to close · Enter to open
        </div>
      </div>
    </div>
  );
}
